# 배포 및 환경 설정 가이드

## 1. Firebase 프로젝트 셋업

### 1.1 Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에서 새 프로젝트 생성
2. 프로젝트 이름 설정 (예: "company-cafe")
3. Google Analytics는 선택사항 (필수 아님)

### 1.2 웹 앱 등록

1. 프로젝트 설정 → "앱 추가" → 웹 (</>) 선택
2. 앱 닉네임 설정 (예: "cafe-web")
3. Firebase SDK 설정 정보 복사 (아래 환경 변수에 사용)

### 1.3 Authentication 설정

1. Firebase Console → Authentication → "시작하기"
2. 로그인 방법 → "이메일/비밀번호" 활성화
3. 사용자 탭에서 첫 사용자 계정 수동 생성 (관리자용)

### 1.4 Cloud Firestore 설정

1. Firebase Console → Firestore Database → "데이터베이스 만들기"
2. 위치 선택 (예: `asia-northeast3` = 서울)
3. 보안 규칙: 처음에는 "테스트 모드"로 시작, 이후 [data-model.md](./data-model.md)의 보안 규칙 적용
4. 초기 데이터 생성:
   - `users` 컬렉션에 관리자 문서 추가:
     ```
     문서 ID: {관리자의 Firebase Auth UID}
     필드:
       uid: "{UID}"
       email: "admin@company.com"
       displayName: "관리자"
       role: "admin"
       createdAt: (서버 타임스탬프)
     ```

### 1.5 Realtime Database 설정

1. Firebase Console → Realtime Database → "데이터베이스 만들기"
2. 위치 선택
3. 보안 규칙: [data-model.md](./data-model.md)의 Realtime Database 보안 규칙 적용

---

## 2. 환경 변수

### `.env.local` (로컬 개발용)

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
```

### `.env.example` (템플릿)

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_DATABASE_URL=
```

> **참고**: `NEXT_PUBLIC_` 접두사가 붙은 환경 변수는 브라우저에 노출됩니다. Firebase API 키는 클라이언트에서 사용하도록 설계되어 있으며, 실제 보안은 Firebase 보안 규칙으로 처리합니다.

---

## 3. 로컬 개발 환경

### 3.1 프로젝트 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버: http://localhost:3000

### 3.2 Firebase Emulator (선택)

로컬에서 Firebase 서비스를 에뮬레이션하여 개발할 수 있습니다.

```bash
# Firebase CLI 설치
npm install -g firebase-tools

# Firebase 로그인
firebase login

# 에뮬레이터 초기화
firebase init emulators
# Auth, Firestore, Realtime Database 에뮬레이터 선택

# 에뮬레이터 실행
firebase emulators:start
```

에뮬레이터 사용 시 `src/lib/firebase/config.ts`에서 조건부로 에뮬레이터에 연결합니다:
```typescript
if (process.env.NODE_ENV === "development") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
  connectDatabaseEmulator(rtdb, "localhost", 9000);
}
```

---

## 4. Vercel 배포

### 4.1 Git 저장소 연결

1. 코드를 GitHub 저장소에 push
2. [Vercel](https://vercel.com)에 로그인
3. "New Project" → GitHub 저장소 선택
4. Framework Preset: "Next.js" (자동 감지)

### 4.2 환경 변수 설정

Vercel 프로젝트 설정 → "Environment Variables"에서 모든 `NEXT_PUBLIC_FIREBASE_*` 변수를 추가합니다.

| 변수명 | 환경 |
|--------|------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Production, Preview, Development |
| `NEXT_PUBLIC_FIREBASE_DATABASE_URL` | Production, Preview, Development |

### 4.3 배포

```bash
# Vercel CLI로 배포 (선택)
npm install -g vercel
vercel

# 또는 Git push 시 자동 배포
git push origin main
```

### 4.4 Firebase 승인 도메인 추가

배포 후, Firebase Console → Authentication → 설정 → "승인된 도메인"에 Vercel 도메인을 추가합니다:
- `your-project.vercel.app`
- 커스텀 도메인이 있다면 해당 도메인도 추가

---

## 5. 운영 체크리스트

- [ ] Firebase 보안 규칙 적용 완료 (테스트 모드 해제)
- [ ] Vercel 환경 변수 설정 완료
- [ ] Firebase 승인 도메인에 Vercel URL 추가
- [ ] 관리자 계정 생성 및 `users` 문서에 `role: "admin"` 설정
- [ ] 초기 메뉴 아이템 등록
- [ ] Firestore 복합 인덱스 생성 (쿼리 실행 시 콘솔에 링크 제공됨)
