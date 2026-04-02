"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { signupWithEmail, createUserProfile } from "@/lib/firebase/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignupPage() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { firebaseUser, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (firebaseUser) {
      router.replace(role === "admin" ? "/admin/dashboard" : "/menu");
    }
  }, [firebaseUser, role, loading, router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("비밀번호는 6자 이상이어야 합니다.");
      return;
    }
    if (password !== confirmPassword) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    setSubmitting(true);
    try {
      const credential = await signupWithEmail(email, password);
      await createUserProfile(credential.user.uid, email, displayName);
    } catch {
      setError("회원가입에 실패했습니다. 이미 사용 중인 이메일일 수 있습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || firebaseUser) return null;

  return (
    <main className="min-h-screen flex items-center justify-center p-6 md:p-12 lg:p-24 selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Decorative blobs */}
      <div className="fixed -z-10 top-[-200px] right-[-100px] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
      <div className="fixed -z-10 bottom-[-150px] left-[-100px] w-[400px] h-[400px] rounded-full bg-tertiary-fixed/10 blur-3xl" />

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left — Branding */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-12 py-8 lg:pr-12">
          <div>
            <h1 className="text-[#D70051] text-4xl lg:text-6xl font-headline font-black italic tracking-tighter mb-4">
              ATEC Cafe
            </h1>
            <p className="font-headline text-3xl lg:text-5xl font-medium tracking-tight text-on-surface max-w-md leading-tight">
              혁신에 연료를,
              <br />
              <span className="text-secondary">한 잔씩.</span>
            </p>
          </div>
          <div className="hidden lg:block relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-on-surface/5">
            <Image
              alt="프리미엄 카페 인테리어"
              className="object-cover w-full h-full"
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
              fill
              sizes="(max-width: 1024px) 0vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-headline font-bold text-lg">사내 전용</p>
              <p className="text-sm opacity-90">
                ATEC 임직원 및 파트너 전용 서비스
              </p>
            </div>
          </div>
        </div>

        {/* Right — Signup Form */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="bg-surface-container-lowest p-8 lg:p-12 rounded-xl shadow-2xl shadow-on-surface/5 ring-1 ring-outline-variant/15">
            <div className="mb-10 text-center lg:text-left">
              <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">
                계정 만들기
              </h2>
              <p className="text-on-secondary-container text-sm">
                ATEC Cafe에 회원가입하세요
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 mb-6 rounded-lg bg-error-container text-on-error-container border-l-4 border-error">
                <span className="material-symbols-outlined text-[18px]">
                  error
                </span>
                <p className="text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="이름"
                type="text"
                placeholder="홍길동"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
                autoComplete="name"
              />
              <Input
                label="이메일"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              <Input
                label="비밀번호"
                type="password"
                placeholder="6자 이상"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <Input
                label="비밀번호 확인"
                type="password"
                placeholder="비밀번호를 다시 입력하세요"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <Button
                type="submit"
                disabled={submitting}
                icon="person_add"
                className="w-full py-4 text-base"
              >
                {submitting ? "가입 중..." : "회원가입"}
              </Button>
            </form>

            <p className="text-sm text-on-surface-variant mt-6 text-center">
              이미 계정이 있으신가요?{" "}
              <Link
                href="/login"
                className="text-primary font-bold hover:underline"
              >
                로그인
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
