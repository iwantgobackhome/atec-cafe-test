"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { loginWithEmail } from "@/lib/firebase/auth";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
    } catch {
      setError("이메일 또는 비밀번호가 올바르지 않습니다.");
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

        {/* Right — Login Form */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="bg-surface-container-lowest p-8 lg:p-12 rounded-xl shadow-2xl shadow-on-surface/5 ring-1 ring-outline-variant/15">
            <div className="mb-10 text-center lg:text-left">
              <h2 className="font-headline text-2xl font-bold text-on-surface mb-2">
                환영합니다
              </h2>
              <p className="text-on-secondary-container text-sm">
                사내 포털에 로그인하세요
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

            <form onSubmit={handleSubmit} className="space-y-6">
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
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <Button
                type="submit"
                disabled={submitting}
                icon="arrow_forward"
                className="w-full py-4 text-base"
              >
                {submitting ? "로그인 중..." : "로그인"}
              </Button>
            </form>

            <p className="text-sm text-on-surface-variant mt-6 text-center">
              계정이 없으신가요?{" "}
              <Link
                href="/signup"
                className="text-primary font-bold hover:underline"
              >
                회원가입
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
