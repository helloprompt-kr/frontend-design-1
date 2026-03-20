# 📊 Sales Dashboard

> **단 한 줄의 프롬프트**로 AI 코딩 에이전트 Antigravity가 생성한 매출 대시보드 웹 앱

## 프롬프트

이 프로젝트는 아래 프롬프트 하나로 시작됐습니다:

> 매출 데이터를 보여주는 대시보드 웹앱을 만들어줘. 월별 매출 차트, 카테고리별 비율 파이 차트, 최근 거래내역 테이블이 있으면 좋겠어. 다크 모드도 지원해줘.

![Antigravity 작업 화면](docs/screenshot.png)

프롬프트를 입력하면 Antigravity가 구현 계획을 작성하고, 유저의 승인 후 자동으로 프로젝트 스캐폴딩부터 CSS 디자인 시스템, 차트 렌더링, 테마 토글, 반응형 레이아웃까지 일괄 생성합니다.

---

## 작업 과정

Antigravity는 아래 절차를 자율적으로 수행했습니다:

| 단계 | 작업 내용 |
|------|----------|
| **1. Planning** | 빈 프로젝트 분석 → Vite + Vanilla JS + Chart.js 스택 결정 → 구현 계획 작성 → 유저 승인 |
| **2. Scaffold** | `package.json` 생성, Vite 개발 서버 설정, Chart.js 의존성 추가 |
| **3. Design System** | CSS Custom Properties 기반 라이트/다크 테마 토큰 정의, 글래스모피즘 카드, 그라디언트 KPI 카드 스타일, 진입 애니메이션 |
| **4. Charts** | Chart.js tree-shaken 임포트, 그라디언트 Bar Chart (월별 매출), Doughnut Chart (카테고리 비율), 테마 변경 시 차트 색상 동적 업데이트 |
| **5. Data & Table** | 한국어 모킹 데이터 (12개월 매출, 5개 카테고리, 12건 거래), 상태 Badge 렌더링 |
| **6. Theme** | `localStorage` 퍼시스턴스, `prefers-color-scheme` 감지, 부드러운 CSS 트랜지션 |
| **7. Verification** | 브라우저 자동 접속 → 라이트/다크 모드 렌더링 확인 → Playwright 전체 페이지 캡처 |

---

## Tech Stack

| 기술 | 용도 |
|------|------|
| **Vite** | 빌드 도구 & HMR 개발 서버 |
| **Vanilla JS** (ES Modules) | 프레임워크 없이 순수 JavaScript |
| **Chart.js 4** | Bar Chart, Doughnut Chart 렌더링 |
| **CSS Custom Properties** | 라이트/다크 테마 변수 시스템 |
| **Playwright** | 자동 스크린샷 캡처 |

## Features

| 기능 | 상세 |
|------|------|
| 📈 KPI 카드 | 총 매출 ₩7.46억, 성장률 +13.6%, 거래 12,847건, 평균 ₩58,100 — 그라디언트 배경 & 호버 애니메이션 |
| 📊 월별 매출 차트 | 1월~12월 매출 데이터를 그라디언트 Bar Chart로 시각화, 커스텀 툴팁 |
| 🍩 카테고리 차트 | 전자제품(35%), 의류(25%), 식품(18%), 홈리빙(13%), 뷰티(9%) — Doughnut Chart |
| 📋 거래 내역 테이블 | 12건의 실거래 데이터, 상태별 컬러 Badge (✓ 완료 / ⏳ 대기 / 🚚 배송중 / ✕ 취소) |
| 🌙 다크 모드 | 원클릭 토글, `localStorage` 저장, OS 시스템 설정 자동 감지, CSS 트랜지션 |
| 📱 반응형 | CSS Grid 기반, 1024px / 768px / 480px 브레이크포인트 |

---

## docs

### ☀️ Light Mode

![Light Mode](docs/dashboard-light.png)

### 🌙 Dark Mode

![Dark Mode](docs/dashboard-dark.png)

---

## Project Structure

```
frontend-design-1/
├── index.html                # 시맨틱 HTML 구조, SEO 메타
├── package.json
├── scripts/
│   └── capture.mjs           # Playwright 스크린샷 캡처 스크립트
├── docs/
│   ├── dashboard-light.png   # 라이트 모드 전체 페이지 캡처
│   ├── dashboard-dark.png    # 다크 모드 전체 페이지 캡처
│   └── screenshot.png        # 에이전트 작업 화면 캡처
└── src/
    ├── main.js               # 앱 진입점 — KPI·테이블 렌더, 테마·차트 초기화
    ├── data.js               # 모킹 데이터 (매출, 카테고리, 거래내역, KPI)
    ├── theme.js              # 다크/라이트 테마 관리 모듈
    ├── charts.js             # Chart.js 인스턴스 생성 & 테마 업데이트
    └── styles/
        ├── variables.css     # 라이트/다크 테마 디자인 토큰
        ├── base.css          # 리셋, 타이포그래피, 스크롤바
        ├── components.css    # 카드, KPI, 테이블, Badge, 애니메이션
        └── layout.css        # CSS Grid 반응형 레이아웃
```

## Getting Started

```bash
npm install
npm run dev
```

`http://localhost:5173/` 에서 대시보드를 확인할 수 있습니다.

## Screenshot Capture

Playwright를 사용하여 스크린샷을 다시 캡처할 수 있습니다:

```bash
npm run dev &              # 개발 서버 기동
node scripts/capture.mjs   # 라이트 & 다크 모드 전체 페이지 캡처
```

## License

MIT
