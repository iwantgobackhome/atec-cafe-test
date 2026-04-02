# 아키텍처

## 기술 스택 상세

### Next.js (App Router)
- **버전**: 15.x (최신)
- **라우팅**: App Router 사용 (`src/app/` 디렉토리)
- **렌더링**: 클라이언트 컴포넌트 중심 (Firebase SDK가 브라우저에서 동작)
- **TypeScript** 사용

### Tailwind CSS
- 유틸리티 기반 스타일링
- 별도 컴포넌트 라이브러리 없이 직접 UI 구성

### Firebase
- **Authentication**: 이메일/비밀번호 로그인
- **Cloud Firestore**: 메인 데이터 저장소 (사용자, 메뉴, 주문)
- **Realtime Database**: 경량 알림 채널 (주문 상태 변경 알림 전용)

### Vercel
- Next.js 네이티브 지원 플랫폼
- Git 연동 자동 배포

## 프로젝트 구조

```
src/
├── app/                          # 페이지 라우트
│   ├── layout.tsx                # 루트 레이아웃 (AuthProvider, CartProvider)
│   ├── page.tsx                  # 진입점 (역할별 리다이렉트)
│   ├── login/
│   │   └── page.tsx              # 로그인 페이지
│   ├── menu/
│   │   └── page.tsx              # 사용자: 메뉴 + 장바구니
│   ├── orders/
│   │   └── page.tsx              # 사용자: 주문 내역
│   └── admin/
│       ├── layout.tsx            # 관리자 권한 가드
│       ├── dashboard/
│       │   └── page.tsx          # 관리자: 실시간 주문 대시보드
│       └── menu/
│           └── page.tsx          # 관리자: 메뉴 CRUD
│
├── components/                   # UI 컴포넌트
│   ├── ui/                       # 범용 UI (Button, Input, Card, Badge, Modal, Spinner)
│   ├── layout/
│   │   └── Navbar.tsx            # 역할별 네비게이션 바
│   ├── auth/
│   │   └── LoginForm.tsx         # 로그인 폼
│   ├── menu/
│   │   ├── MenuItemCard.tsx      # 메뉴 아이템 카드
│   │   ├── MenuGrid.tsx          # 메뉴 그리드 레이아웃
│   │   └── MenuItemForm.tsx      # 메뉴 생성/수정 폼 (관리자)
│   ├── orders/
│   │   ├── Cart.tsx              # 장바구니 (사이드바/드로어)
│   │   ├── OrderCard.tsx         # 주문 카드
│   │   ├── OrderStatusBadge.tsx  # 상태 뱃지 (색상 코딩)
│   │   └── OrderList.tsx         # 주문 목록
│   └── notifications/
│       └── OrderNotification.tsx # 토스트 알림
│
├── lib/                          # 라이브러리/유틸리티
│   ├── firebase/
│   │   ├── config.ts             # Firebase 앱 초기화
│   │   ├── auth.ts               # 인증 헬퍼 함수
│   │   ├── firestore.ts          # Firestore CRUD 함수
│   │   └── realtime.ts           # Realtime DB 알림 함수
│   └── utils.ts                  # 공통 유틸리티 (가격 포맷, 날짜 포맷 등)
│
├── hooks/                        # 커스텀 React 훅
│   ├── useAuth.ts                # 인증 상태 (user, role, loading)
│   ├── useMenu.ts                # 메뉴 아이템 실시간 구독
│   ├── useOrders.ts              # 주문 실시간 구독
│   ├── useCart.ts                # 장바구니 상태
│   └── useNotifications.ts       # 알림 구독
│
├── context/                      # React Context
│   ├── AuthContext.tsx            # 인증 상태 Provider
│   └── CartContext.tsx            # 장바구니 상태 Provider
│
└── types/
    └── index.ts                  # TypeScript 인터페이스/타입
```

## 설계 결정사항

### 1. Firestore + Realtime Database 하이브리드 구조

**결정**: 구조화된 데이터(사용자, 메뉴, 주문)는 Firestore에, 실시간 알림 채널은 Realtime Database에 저장한다.

**이유**:
- Firestore는 복잡한 쿼리(상태별 필터링, 사용자별 주문 조회)에 적합
- Realtime Database는 낮은 지연시간의 push 기반 알림에 적합
- 사용자가 주문 내역 페이지가 아닌 다른 페이지에 있을 때도 토스트 알림을 받을 수 있음

**대안**: Firestore `onSnapshot`만으로도 실시간 업데이트가 가능하지만, 별도 알림 채널이 있으면 알림 이력 관리와 읽음 처리가 더 깔끔하다.

### 2. 관리자 역할 관리: Firestore 문서 필드

**결정**: Firebase Custom Claims 대신 Firestore `users` 컬렉션의 `role` 필드로 관리자를 구분한다.

**이유**:
- Custom Claims 설정에는 Firebase Admin SDK(서버 사이드)가 필요하여 복잡도 증가
- 사내 소규모 앱에서는 Firestore 문서 필드로 충분
- 첫 관리자는 Firebase Console에서 직접 `role: "admin"` 설정

**보안**: Firestore 보안 규칙에서 `role` 필드를 읽어 권한을 검증한다.

### 3. 클라이언트 사이드 렌더링 중심

**결정**: Firebase SDK가 브라우저에서 직접 Firestore/RTDB와 통신하며, 별도 백엔드 API를 두지 않는다.

**이유**:
- Firebase 보안 규칙이 서버 사이드 인가를 대체
- 실시간 리스너(`onSnapshot`, `onValue`)는 클라이언트 SDK에서만 사용 가능
- Vercel 서버리스 함수가 필요하지 않아 구조가 단순

### 4. 가격 단위

**결정**: 가격은 원(KRW) 정수 단위로 저장한다.

**이유**: 한국 원화는 소수점이 없으므로 정수 처리가 자연스럽다.

## 컴포넌트 관계도

```
App (layout.tsx)
├── AuthProvider (context)
│   ├── CartProvider (context)
│   │   ├── Navbar
│   │   │   └── NotificationBell (알림 뱃지)
│   │   │
│   │   ├── LoginPage
│   │   │   └── LoginForm
│   │   │
│   │   ├── MenuPage (사용자)
│   │   │   ├── MenuGrid
│   │   │   │   └── MenuItemCard (여러 개)
│   │   │   └── Cart (사이드바)
│   │   │
│   │   ├── OrdersPage (사용자)
│   │   │   └── OrderList
│   │   │       └── OrderCard (여러 개)
│   │   │           └── OrderStatusBadge
│   │   │
│   │   └── Admin (layout: 권한 가드)
│   │       ├── DashboardPage
│   │       │   └── OrderList (상태별 그룹)
│   │       │       └── OrderCard + 액션 버튼
│   │       └── MenuManagementPage
│   │           ├── MenuItemCard + 수정/삭제
│   │           └── MenuItemForm (모달)
│   │
│   └── OrderNotification (토스트, 전역)
```
