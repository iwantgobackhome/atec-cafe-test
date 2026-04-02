# 데이터 모델

## Firestore 컬렉션

### `users` 컬렉션

문서 ID: Firebase Auth UID

| 필드 | 타입 | 설명 |
|------|------|------|
| `uid` | string | Firebase Auth UID |
| `email` | string | 이메일 주소 |
| `displayName` | string | 표시 이름 |
| `role` | string | `"user"` 또는 `"admin"` |
| `createdAt` | Timestamp | 계정 생성일 |

```typescript
interface User {
  uid: string;
  email: string;
  displayName: string;
  role: "user" | "admin";
  createdAt: Timestamp;
}
```

### `menuItems` 컬렉션

문서 ID: 자동 생성

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | string | 문서 ID |
| `name` | string | 메뉴 이름 (예: "아메리카노") |
| `description` | string | 메뉴 설명 |
| `price` | number | 가격 (원, 정수) |
| `category` | string | 카테고리 (예: "coffee", "beverage", "food", "dessert") |
| `imageUrl` | string | 이미지 URL (선택) |
| `available` | boolean | 판매 가능 여부 |
| `createdAt` | Timestamp | 생성일 |
| `updatedAt` | Timestamp | 수정일 |

```typescript
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  available: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### `orders` 컬렉션

문서 ID: 자동 생성

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | string | 문서 ID |
| `userId` | string | 주문자 UID |
| `userDisplayName` | string | 주문자 이름 (비정규화) |
| `items` | OrderItem[] | 주문 항목 배열 |
| `totalPrice` | number | 총 가격 (원) |
| `status` | string | 주문 상태 |
| `createdAt` | Timestamp | 주문 시각 |
| `updatedAt` | Timestamp | 마지막 상태 변경 시각 |

```typescript
interface Order {
  id: string;
  userId: string;
  userDisplayName: string;
  items: OrderItem[];
  totalPrice: number;
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

interface OrderItem {
  menuItemId: string;
  name: string;       // 주문 시점 스냅샷
  price: number;      // 주문 시점 스냅샷
  quantity: number;
}
```

**주문 상태 흐름**:
```
pending ──► preparing ──► ready ──► completed
   │                        │
   └──► cancelled           └──► cancelled (선택)
```

| 상태 | 설명 | 변경 주체 |
|------|------|-----------|
| `pending` | 주문 접수됨 | 사용자 (주문 시 자동) |
| `preparing` | 제조 중 | 관리자 |
| `ready` | 제조 완료, 픽업 대기 | 관리자 |
| `completed` | 픽업 완료 | 관리자 |
| `cancelled` | 주문 취소 | 관리자 |

## Realtime Database 구조

### `/notifications/{userId}/{notificationId}`

| 필드 | 타입 | 설명 |
|------|------|------|
| `orderId` | string | 관련 주문 ID |
| `status` | string | 변경된 주문 상태 |
| `message` | string | 알림 메시지 |
| `timestamp` | number | Unix 밀리초 |
| `read` | boolean | 읽음 여부 |

```typescript
interface OrderNotification {
  orderId: string;
  status: string;
  message: string;
  timestamp: number;
  read: boolean;
}
```

**알림 메시지 매핑**:

| 상태 변경 | 메시지 |
|-----------|--------|
| → `preparing` | "주문하신 음료를 제조 중입니다." |
| → `ready` | "주문하신 음료가 준비되었습니다! 픽업해 주세요." |
| → `cancelled` | "주문이 취소되었습니다." |

## 보안 규칙

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // 헬퍼: 현재 사용자가 관리자인지 확인
    function isAdmin() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "admin";
    }

    // users: 본인 문서만 읽기 가능, 쓰기 불가 (콘솔에서만 관리)
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if false;
    }

    // menuItems: 인증된 사용자 읽기, 관리자만 쓰기
    match /menuItems/{itemId} {
      allow read: if request.auth != null;
      allow create, update, delete: if request.auth != null && isAdmin();
    }

    // orders: 본인 주문만 읽기/생성, 관리자는 모든 주문 읽기/상태 업데이트
    match /orders/{orderId} {
      allow read: if request.auth != null
        && (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if request.auth != null
        && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null && isAdmin();
    }
  }
}
```

### Realtime Database Security Rules

```json
{
  "rules": {
    "notifications": {
      "$userId": {
        ".read": "$userId === auth.uid",
        ".write": "$userId === auth.uid || root.child('users').child(auth.uid).child('role').val() === 'admin'"
      }
    }
  }
}
```

## 인덱스

### Firestore 복합 인덱스

| 컬렉션 | 필드 | 용도 |
|---------|------|------|
| `orders` | `userId` ASC, `createdAt` DESC | 사용자별 주문 내역 조회 |
| `orders` | `status` ASC, `createdAt` ASC | 관리자 대시보드: 상태별 주문 조회 |
| `menuItems` | `available` ASC, `category` ASC | 판매 가능 메뉴 카테고리별 조회 |
