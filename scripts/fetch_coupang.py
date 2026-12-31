#!/usr/bin/env python3
"""Fetch Coupang Partners Open API data into public/data/*.json.

Reads credentials strictly from environment variables:
  - COUPANG_ACCESS_KEY
  - COUPANG_SECRET_KEY

Outputs:
  - public/data/goldbox.json
  - public/data/matched-products.json
  - public/data/price-history.json
"""

from __future__ import annotations

import datetime as dt
import hashlib
import hmac
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

DOMAIN = "https://api-gateway.coupang.com"
SUB_ID = "dadanote"
BASE_API = "/v2/providers/affiliate_open_api/apis/openapi/v1"
DATA_DIR = Path(__file__).resolve().parent.parent / "public" / "data"
MAX_HISTORY_DAYS = 60
SLEEP_SECONDS = 1.2

KST = dt.timezone(dt.timedelta(hours=9))

MATCHED_GROUPS: list[tuple[str, str, str]] = [
    ("parental", "육아 필수템 인기 추천", "하기스 기저귀"),
    ("growth", "아이 성장·영양 인기 추천", "어린이 멀티비타민"),
    ("work", "직장인 데스크 인기템", "인체공학 마우스"),
    ("electricity", "전기요금 절약 가전 추천", "저전력 서큘레이터"),
    ("finance", "재테크·금융 인기 도서", "재테크 베스트셀러"),
    ("parttime", "근무·출퇴근 실용템 추천", "스탠리 텀블러"),
    ("diet", "다이어트·식단 관리 인기템", "닭가슴살 프로틴"),
    ("shopping", "가성비 대용량 생필품 추천", "코멧 생필품 대용량"),
    ("car", "자동차 필수 용품 추천", "차량용 무선충전 거치대"),
    ("moving", "이사·입주 필수템 추천", "입주 청소 용품"),
]

TRACKED_ITEMS: list[tuple[str, str, str, str]] = [
    ("huggies-diaper", "육아", "하기스 네이처메이드 기저귀", "하기스 네이처메이드 기저귀"),
    ("bebesup-wipes", "육아", "베베숲 아기 물티슈", "베베숲 물티슈"),
    ("samdasoo-2l", "생필품", "제주 삼다수 2L", "삼다수 2L 12병"),
    ("shin-ramyun", "식품", "농심 신라면 멀티팩", "신라면 20개"),
    ("comet-tissue", "생필품", "코멧 순백 롤화장지", "코멧 화장지 30롤"),
    ("logitech-mx", "디지털", "로지텍 MX 마우스", "로지텍 MX Master 3S"),
    ("airpods", "디지털", "애플 에어팟", "애플 에어팟 4세대"),
    ("cuckoo-rice", "가전", "쿠쿠 전기밥솥", "쿠쿠 6인용 전기밥솥"),
    ("xiaomi-air", "가전", "샤오미 공기청정기", "샤오미 공기청정기"),
    ("stanley-tumbler", "생활", "스탠리 퀜처 텀블러", "스탠리 퀜처 텀블러"),
]


def kst_now() -> dt.datetime:
    return dt.datetime.now(KST)


def generate_hmac(method: str, path: str, query: str, access_key: str, secret_key: str) -> str:
    signed_date = dt.datetime.now(dt.timezone.utc).strftime("%y%m%dT%H%M%SZ")
    message = f"{signed_date}{method}{path}{query}"
    signature = hmac.new(
        secret_key.encode("utf-8"),
        message.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
    return (
        f"CEA algorithm=HmacSHA256, access-key={access_key}, "
        f"signed-date={signed_date}, signature={signature}"
    )


def coupang_get(path: str, params: dict[str, str | int], access_key: str, secret_key: str) -> dict | None:
    query = urllib.parse.urlencode(params)
    authorization = generate_hmac("GET", path, query, access_key, secret_key)
    url = f"{DOMAIN}{path}?{query}" if query else f"{DOMAIN}{path}"
    req = urllib.request.Request(
        url,
        method="GET",
        headers={
            "Authorization": authorization,
            "Content-Type": "application/json",
            "User-Agent": "dadanote-updater/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw)
    except urllib.error.HTTPError as exc:
        body = ""
        try:
            body = exc.read().decode("utf-8", errors="ignore")[:300]
        except Exception:
            pass
        print(f"[WARN] HTTP {exc.code} for {path}: {body}", file=sys.stderr)
        return None
    except Exception as exc:
        print(f"[WARN] Request failed for {path}: {exc}", file=sys.stderr)
        return None


def normalize_product(item: dict) -> dict:
    return {
        "productId": item.get("productId"),
        "productName": str(item.get("productName", "")).strip(),
        "productPrice": int(item.get("productPrice") or 0),
        "productImage": str(item.get("productImage", "")).strip(),
        "productUrl": str(item.get("productUrl", "")).strip(),
        "categoryName": str(item.get("categoryName", "")).strip() or "기타",
        "isRocket": bool(item.get("isRocket", False)),
        "isFreeShipping": bool(item.get("isFreeShipping", False)),
    }


def extract_products(payload: dict | None) -> list[dict]:
    if not payload or payload.get("rCode") != "0":
        return []
    data = payload.get("data")
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for k in ("productData", "items", "products"):
            if isinstance(data.get(k), list):
                return data[k]
    return []


def load_json(path: Path, default):
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def save_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


def fetch_goldbox(access_key: str, secret_key: str, updated_at: str) -> int:
    path = DATA_DIR / "goldbox.json"
    existing = load_json(path, {"updatedAt": "", "items": []})
    payload = coupang_get(f"{BASE_API}/products/goldbox", {"subId": SUB_ID}, access_key, secret_key)
    raw_items = extract_products(payload)
    items = [normalize_product(x) for x in raw_items if x.get("productUrl") and int(x.get("productPrice") or 0) > 0][:30]
    if items:
        save_json(path, {"updatedAt": updated_at, "items": items})
        return len(items)
    print("[WARN] goldbox empty; preserving existing file", file=sys.stderr)
    return len(existing.get("items", []))


def fetch_matched_products(access_key: str, secret_key: str, updated_at: str) -> dict[str, int]:
    path = DATA_DIR / "matched-products.json"
    existing = load_json(path, {"updatedAt": "", "groups": {}})
    groups: dict[str, dict] = dict(existing.get("groups", {}))
    counts: dict[str, int] = {}

    updated_any = False
    for key, title, keyword in MATCHED_GROUPS:
        time.sleep(SLEEP_SECONDS)
        payload = coupang_get(
            f"{BASE_API}/products/search",
            {"keyword": keyword, "limit": 4, "subId": SUB_ID},
            access_key,
            secret_key,
        )
        raw_items = extract_products(payload)
        items = [normalize_product(x) for x in raw_items if x.get("productUrl") and int(x.get("productPrice") or 0) > 0][:4]
        if items:
            groups[key] = {"title": title, "keyword": keyword, "items": items}
            updated_any = True
            counts[key] = len(items)
        else:
            print(f"[WARN] matched group '{key}' empty; preserving previous", file=sys.stderr)
            counts[key] = len(groups.get(key, {}).get("items", []))

    if updated_any:
        save_json(path, {"updatedAt": updated_at, "groups": groups})
    return counts


def fetch_price_history(access_key: str, secret_key: str, updated_at: str, today: str) -> int:
    path = DATA_DIR / "price-history.json"
    existing = load_json(path, {"updatedAt": "", "items": []})
    existing_map = {item["key"]: item for item in existing.get("items", []) if isinstance(item, dict) and item.get("key")}

    result_items: list[dict] = []
    updated_any = False

    for key, category, label, keyword in TRACKED_ITEMS:
        time.sleep(SLEEP_SECONDS)
        prev = existing_map.get(key, {})
        history = list(prev.get("history", [])) if isinstance(prev.get("history"), list) else []

        payload = coupang_get(
            f"{BASE_API}/products/search",
            {"keyword": keyword, "limit": 1, "subId": SUB_ID},
            access_key,
            secret_key,
        )
        raw_items = extract_products(payload)
        norm = None
        if raw_items:
            cand = normalize_product(raw_items[0])
            if cand["productUrl"] and cand["productPrice"] > 0:
                norm = cand

        if norm:
            updated_any = True
            price = norm["productPrice"]
            # Update today's entry in place or append
            history = [h for h in history if h.get("date") != today and isinstance(h.get("price"), (int, float))]
            history.append({"date": today, "price": price})
            history = sorted(history, key=lambda h: h["date"])[-MAX_HISTORY_DAYS:]
            prices = [int(h["price"]) for h in history]
            min_price = min(prices)
            max_price = max(prices)
            avg_price = round(sum(prices) / len(prices))
            diff_pct = round(((price - avg_price) / avg_price) * 100, 1) if avg_price > 0 else 0.0

            result_items.append(
                {
                    "key": key,
                    "category": category,
                    "label": label,
                    "keyword": keyword,
                    "productId": norm["productId"],
                    "productName": norm["productName"],
                    "productImage": norm["productImage"],
                    "productUrl": norm["productUrl"],
                    "isRocket": norm["isRocket"],
                    "isFreeShipping": norm["isFreeShipping"],
                    "currentPrice": price,
                    "minPrice": min_price,
                    "maxPrice": max_price,
                    "avgPrice": avg_price,
                    "diffPct": diff_pct,
                    "history": history,
                }
            )
        elif prev:
            print(f"[WARN] tracked item '{key}' empty; preserving previous", file=sys.stderr)
            result_items.append(prev)
        else:
            print(f"[WARN] tracked item '{key}' empty and no previous entry", file=sys.stderr)

    if updated_any and result_items:
        save_json(path, {"updatedAt": updated_at, "items": result_items})
    return len(result_items)


def main() -> int:
    access_key = os.environ.get("COUPANG_ACCESS_KEY", "").strip()
    secret_key = os.environ.get("COUPANG_SECRET_KEY", "").strip()
    if not access_key or not secret_key:
        print("[ERROR] COUPANG_ACCESS_KEY and COUPANG_SECRET_KEY must be set.", file=sys.stderr)
        return 1

    now = kst_now()
    updated_at = now.strftime("%Y-%m-%d %H:%M KST")
    today = now.strftime("%Y-%m-%d")

    goldbox_count = fetch_goldbox(access_key, secret_key, updated_at)
    matched_counts = fetch_matched_products(access_key, secret_key, updated_at)
    tracked_count = fetch_price_history(access_key, secret_key, updated_at, today)

    print(f"goldbox_items={goldbox_count}")
    print(f"matched_groups={json.dumps(matched_counts, ensure_ascii=False)}")
    print(f"tracked_items={tracked_count}")

    if goldbox_count == 0 and sum(matched_counts.values()) == 0 and tracked_count == 0:
        print("[ERROR] No data fetched from Coupang API.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
