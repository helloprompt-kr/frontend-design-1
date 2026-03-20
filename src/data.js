/**
 * Mock data for the sales dashboard.
 * In a production app, this would come from an API.
 */

export const monthlySales = {
  labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
  data: [4200, 3800, 5100, 4700, 5900, 6300, 5800, 7200, 6800, 7500, 8100, 9200],
};

export const categoryData = {
  labels: ['전자제품', '의류/패션', '식품/음료', '홈/리빙', '뷰티/헬스'],
  data: [35, 25, 18, 13, 9],
  colors: {
    light: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'],
    dark: ['#818cf8', '#a78bfa', '#f472b6', '#fbbf24', '#34d399'],
  },
};

export const kpiData = [
  {
    icon: '💰',
    label: '총 매출',
    value: '₩7.46억',
    change: '+12.5%',
    positive: true,
    gradient: 'var(--kpi-gradient-1)',
  },
  {
    icon: '📈',
    label: '전월 대비 성장률',
    value: '+13.6%',
    change: '+2.1%p',
    positive: true,
    gradient: 'var(--kpi-gradient-2)',
  },
  {
    icon: '🛒',
    label: '총 거래 건수',
    value: '12,847건',
    change: '+8.3%',
    positive: true,
    gradient: 'var(--kpi-gradient-3)',
  },
  {
    icon: '💳',
    label: '평균 거래 금액',
    value: '₩58,100',
    change: '-2.1%',
    positive: false,
    gradient: 'var(--kpi-gradient-4)',
  },
];

export const transactions = [
  { date: '2025-12-20', customer: '김민수', product: '맥북 프로 14"', category: '전자제품', amount: 2890000, status: 'completed' },
  { date: '2025-12-20', customer: '이서연', product: '나이키 에어맥스', category: '의류/패션', amount: 189000, status: 'completed' },
  { date: '2025-12-19', customer: '박지훈', product: '다이슨 에어랩', category: '뷰티/헬스', amount: 698000, status: 'pending' },
  { date: '2025-12-19', customer: '최유진', product: '삼성 OLED TV 65"', category: '전자제품', amount: 3290000, status: 'completed' },
  { date: '2025-12-18', customer: '정하늘', product: '유기농 선물 세트', category: '식품/음료', amount: 85000, status: 'completed' },
  { date: '2025-12-18', customer: '한소희', product: '이케아 소파', category: '홈/리빙', amount: 1250000, status: 'shipping' },
  { date: '2025-12-17', customer: '오준석', product: '애플 워치 울트라', category: '전자제품', amount: 1149000, status: 'completed' },
  { date: '2025-12-17', customer: '윤서아', product: '구찌 크로스백', category: '의류/패션', amount: 2180000, status: 'pending' },
  { date: '2025-12-16', customer: '임도현', product: '네스프레소 머신', category: '식품/음료', amount: 459000, status: 'completed' },
  { date: '2025-12-16', customer: '송지우', product: '필립스 전동칫솔', category: '뷰티/헬스', amount: 129000, status: 'shipping' },
  { date: '2025-12-15', customer: '강민지', product: '발뮤다 토스터', category: '홈/리빙', amount: 289000, status: 'completed' },
  { date: '2025-12-15', customer: '배수진', product: '아디다스 운동화', category: '의류/패션', amount: 159000, status: 'cancelled' },
];

export const statusMap = {
  completed: { label: '완료', class: 'badge--success', icon: '✓' },
  pending: { label: '대기', class: 'badge--warning', icon: '⏳' },
  shipping: { label: '배송중', class: 'badge--info', icon: '🚚' },
  cancelled: { label: '취소', class: 'badge--danger', icon: '✕' },
};
