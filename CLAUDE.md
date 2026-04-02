# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

사내 카페 주문 시스템 — 직원이 메뉴를 주문하고 관리자(바리스타)가 실시간으로 주문을 처리하는 웹 앱.

## Tech Stack

- **Next.js** (App Router, TypeScript) + **Tailwind CSS**
- **Firebase Auth** (이메일/비밀번호), **Cloud Firestore** (데이터), **Realtime Database** (알림)
- **Vercel** 배포

## Commands

```bash
npm run dev          # 개발 서버 (http://localhost:3000)
npm run build        # 프로덕션 빌드
npm run lint         # ESLint
```

## Architecture

- **Hybrid Firebase**: Firestore for structured data (users, menuItems, orders), Realtime Database solely for push notifications (`/notifications/{userId}`)
- **Client-side only**: No backend API routes. Firebase SDK communicates directly with Firestore/RTDB. Security enforced via Firebase security rules.
- **Admin role**: Determined by `role` field in Firestore `users/{uid}` document (not Custom Claims)
- **Real-time**: Firestore `onSnapshot` for order/menu live updates; RTDB `onChildAdded` for toast notifications
- All prices stored as integer KRW (no decimals)

## Key Patterns

- Auth state managed via `AuthContext` → `useAuth` hook (provides user, role, loading)
- Cart state managed via `CartContext` → `useCart` hook (client-side only, not persisted)
- Firebase instances initialized once in `src/lib/firebase/config.ts` with `getApps().length === 0` guard
- All Firestore/RTDB listeners use `useEffect` cleanup to unsubscribe on unmount
- Route protection: admin routes guarded in `src/app/admin/layout.tsx`, user routes check auth in individual pages

## Documentation

Detailed specs in `docs/`: architecture, data model with Firestore schemas and security rules, feature specs, deployment guide.
