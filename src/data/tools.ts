export type ToolCategory = 'salary' | 'family' | 'finance' | 'life';
export type CoupangGroup = 'parental' | 'growth' | 'work' | 'electricity' | 'finance' | 'parttime';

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
  { key: 'finance', label: '금융·대출' },
  { key: 'life', label: '생활·전기' },
];

export const TOOLS: ToolItem[] = [
  {
    slug: 'parental-leave',
    href: '/tools/parental-leave/',
    category: 'family',
    badge: '육아·직장',
    title: '2026 육아휴직 & 단축근무 급여 계산기',
    shortTitle: '육아휴직',
    desc: '2026년 개정 상한액(최대 250만·사후지급금 폐지), 6+6 부모휴직(최대 450만), 육아기 단축근무 실수령액을 자동 계산합니다.',
    coupangGroup: 'parental',
  },
  {
    slug: 'annual-leave',
    href: '/tools/annual-leave/',
    category: 'salary',
    badge: '급여·노무',
    title: '2026 연차수당 & 미사용 연차 계산기',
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
    title: '2026 퇴직금 & 실업급여 통합 계산기',
    shortTitle: '퇴직금·실업급여',
    desc: '입사·퇴사일과 급여, 만 나이, 고용보험 가입기간으로 예상 퇴직금과 구직급여(실업급여) 총액을 한 번에 계산합니다.',
    coupangGroup: 'work',
    isNew: true,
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
    isNew: true,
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
    isNew: true,
  },
  {
    slug: 'weekly-holiday-pay',
    href: '/tools/weekly-holiday-pay/',
    category: 'salary',
    badge: '급여·노무',
    title: '2026 알바 주휴수당·연장/야간수당 계산기',
    shortTitle: '주휴·야간수당',
    desc: '2026 최저시급(10,320원) 기준 주휴수당 발생 여부, 5인 이상 가산수당, 3.3%·4대보험 공제 후 실수령액을 계산합니다.',
    coupangGroup: 'parttime',
    isNew: true,
  },
];
