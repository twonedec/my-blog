export const LAST_VERIFIED = '2027.01';

export type ToolCategory = 'salary' | 'family' | 'finance' | 'life';
export type CoupangGroup =
  | 'parental'
  | 'growth'
  | 'work'
  | 'electricity'
  | 'finance'
  | 'parttime'
  | 'diet'
  | 'shopping'
  | 'car'
  | 'moving';

export interface ToolItem {
  slug: string;
  href: string;
  category: ToolCategory;
  badge: string;
  title: string;
  shortTitle: string;
  desc: string;
  coupangGroup: CoupangGroup;
  isNew?: boolean;
}

export const CATEGORIES: { key: 'all' | ToolCategory; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'salary', label: '급여·노무' },
  { key: 'family', label: '육아·가족' },
  { key: 'finance', label: '금융·부동산·차' },
  { key: 'life', label: '생활·건강·쇼핑' },
];

export const TOOLS: ToolItem[] = [
  {
    slug: 'parental-leave',
    href: '/tools/parental-leave/',
    category: 'family',
    badge: '육아·직장',
    title: '육아휴직 & 단축근무 급여 계산기',
    shortTitle: '육아휴직',
    desc: '2026년 개정 상한액(최대 250만·사후지급금 폐지), 6+6 부모휴직(최대 450만), 육아기 단축근무 실수령액을 자동 계산합니다.',
    coupangGroup: 'parental',
  },
  {
    slug: 'annual-leave',
    href: '/tools/annual-leave/',
    category: 'salary',
    badge: '급여·노무',
    title: '연차수당 & 미사용 연차 계산기',
    shortTitle: '연차수당',
    desc: '통상임금 기준 1일 통상임금, 시간급, 미사용 연차수당(세전·세후) 및 입사일 기준 발생일수를 자동 계산합니다.',
    coupangGroup: 'work',
  },
  {
    slug: '4insur',
    href: '/tools/4insur/',
    category: 'salary',
    badge: '급여·노무',
    title: '4대보험 & 월급 실수령액 계산기',
    shortTitle: '4대보험',
    desc: '2026년 최신 요율(국민연금 9.5%, 건강보험 7.19%)로 4대보험 공제액과 실수령액을 1초 만에 계산합니다.',
    coupangGroup: 'work',
  },
  {
    slug: 'growth',
    href: '/tools/growth/',
    category: 'family',
    badge: '육아·가족',
    title: '아이 키·몸무게 성장 백분위 계산기',
    shortTitle: '성장 백분위',
    desc: '질병관리청·대한소아청소년과학회 2017 공식 성장도표 기준으로 또래 대비 백분위를 계산합니다.',
    coupangGroup: 'growth',
  },
  {
    slug: 'severance-unemployment',
    href: '/tools/severance-unemployment/',
    category: 'salary',
    badge: '급여·노무',
    title: '퇴직금 & 실업급여 통합 계산기',
    shortTitle: '퇴직금·실업급여',
    desc: '입사·퇴사일과 급여, 만 나이, 고용보험 가입기간으로 예상 퇴직금과 구직급여(실업급여) 총액을 한 번에 계산합니다.',
    coupangGroup: 'work',
  },
  {
    slug: 'electricity-bill',
    href: '/tools/electricity-bill/',
    category: 'life',
    badge: '생활·전기',
    title: '에어컨·히터 전기요금 누진세 폭탄 계산기',
    shortTitle: '전기요금 누진세',
    desc: '하루 가동시간과 소비전력으로 평소 대비 월 추가 전기요금과 누진 단계 진입 여부를 즉시 시뮬레이션합니다.',
    coupangGroup: 'electricity',
  },
  {
    slug: 'loan-dsr',
    href: '/tools/loan-dsr/',
    category: 'finance',
    badge: '금융·대출',
    title: '대출 이자·상환방식 비교 & DSR 한도 계산기',
    shortTitle: '대출·DSR',
    desc: '원리금균등·원금균등·만기일시 상환 총 이자와 중도상환수수료, 연소득 기준 DSR 추가 대출 한도를 비교합니다.',
    coupangGroup: 'finance',
  },
  {
    slug: 'weekly-holiday-pay',
    href: '/tools/weekly-holiday-pay/',
    category: 'salary',
    badge: '급여·노무',
    title: '알바 주휴수당·연장/야간수당 계산기',
    shortTitle: '주휴·야간수당',
    desc: '2026 최저시급(10,320원) 기준 주휴수당 발생 여부, 5인 이상 가산수당, 3.3%·4대보험 공제 후 실수령액을 계산합니다.',
    coupangGroup: 'parttime',
  },
  {
    slug: 'baby-cost',
    href: '/tools/baby-cost/',
    category: 'family',
    badge: '육아·가족',
    title: '아기 분유·기저귀 월 비용 & 소모량 계산기',
    shortTitle: '분유·기저귀',
    desc: '월령별 기저귀 교체 횟수와 하루 수유량을 바탕으로 월 필요 팩수·캔수와 연간 육아 소모품 비용을 계산합니다.',
    coupangGroup: 'parental',
    isNew: true,
  },
  {
    slug: 'bmr-tdee',
    href: '/tools/bmr-tdee/',
    category: 'life',
    badge: '건강·다이어트',
    title: '기초대사량(BMR)·칼로리(TDEE)·탄단지 계산기',
    shortTitle: 'BMR·탄단지',
    desc: 'Mifflin-St Jeor 공식으로 기초대사량·BMI·목표 칼로리와 감량/유지/증량별 탄수화물·단백질·지방(g)을 계산합니다.',
    coupangGroup: 'diet',
    isNew: true,
  },
  {
    slug: 'unit-price',
    href: '/tools/unit-price/',
    category: 'life',
    badge: '생활·쇼핑',
    title: '대용량 vs 소용량 가성비 단가 비교기',
    shortTitle: '단가 비교기',
    desc: '100g당·100ml당·1장당 가격을 비교해 최저가 상품과 1위 대비 가격 차이(%), 연간 절약액을 판정합니다.',
    coupangGroup: 'shopping',
    isNew: true,
  },
  {
    slug: 'car-cost',
    href: '/tools/car-cost/',
    category: 'finance',
    badge: '자동차',
    title: '신차·중고차 취등록세·할부·월 유류비 계산기',
    shortTitle: '자동차 비용',
    desc: '경차·하이브리드·전기차 감면을 반영한 취등록세, 채권 할인, 초기 현금, 월 할부금·유류비를 한 번에 계산합니다.',
    coupangGroup: 'car',
    isNew: true,
  },
  {
    slug: 'real-estate-tax',
    href: '/tools/real-estate-tax/',
    category: 'finance',
    badge: '부동산',
    title: '부동산 취득세·중개보수(복비) 통합 계산기',
    shortTitle: '취득세·복비',
    desc: '매매·전세·월세 유형과 주택 수, 전용면적별 취득세(지방교육세·농특세 포함)와 법정 상한 중개보수를 계산합니다.',
    coupangGroup: 'moving',
    isNew: true,
  },
  {
    slug: 'compound-etf',
    href: '/tools/compound-etf/',
    category: 'finance',
    badge: '금융·투자',
    title: '복리·적립식 ETF·배당 재투자 시뮬레이터',
    shortTitle: '복리·ETF',
    desc: '초기 투자금, 월 적립금, 연 수익률·배당률, 재투자 여부로 장기 자산 성장 추이와 차트를 시뮬레이션합니다.',
    coupangGroup: 'finance',
    isNew: true,
  },
  {
    slug: 'savings-parking',
    href: '/tools/savings-parking/',
    category: 'finance',
    badge: '금융·저축',
    title: '예적금 만기 수령액 & 파킹통장 일복리 비교기',
    shortTitle: '예적금·파킹',
    desc: '일반과세(15.4%)·세금우대·비과세 기준 실수령액과 단리·월복리·파킹통장 일복리 이자를 나란히 비교합니다.',
    coupangGroup: 'finance',
    isNew: true,
  },
  {
    slug: 'gift-tax',
    href: '/tools/gift-tax/',
    category: 'finance',
    badge: '세금·가족',
    title: '가족 간 증여세 면제한도 & 예상 세액 계산기',
    shortTitle: '증여세',
    desc: '배우자·자녀 관계별 10년 공제 한도, 혼인·출산 추가 공제(1억), 자진신고 3% 세액공제까지 자동 계산합니다.',
    coupangGroup: 'finance',
    isNew: true,
  },
  {
    slug: 'retirement-gap',
    href: '/tools/retirement-gap/',
    category: 'finance',
    badge: '노후·중위소득',
    title: '중위소득 위치 & 노후 부족액·국민연금 계산기',
    shortTitle: '노후 부족액',
    desc: '2026년 1~5인 가구 기준 중위소득 대비 내 위치와, 국민연금·은퇴 생활비 공백(월 부족액) 및 필요한 은퇴 자산·월 적립금을 계산합니다.',
    coupangGroup: 'finance',
    isNew: true,
  },
];
