"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AdminSidebar from "@/components/layout/AdminSidebar";
import Spinner from "@/components/ui/Spinner";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { firebaseUser, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!firebaseUser) {
      router.replace("/login");
    } else if (role !== "admin") {
      router.replace("/menu");
    }
  }, [firebaseUser, role, loading, router]);

  if (loading || !firebaseUser || role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AdminSidebar />
      <div className="lg:pl-64 pt-20 pb-12 px-6 lg:px-12">{children}</div>
    </div>
  );
}
