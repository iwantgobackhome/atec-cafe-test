"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Spinner from "@/components/ui/Spinner";

export default function HomePage() {
  const { firebaseUser, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!firebaseUser) {
      router.replace("/login");
    } else if (role === "admin") {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/menu");
    }
  }, [firebaseUser, role, loading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Spinner className="w-10 h-10" />
    </div>
  );
}
