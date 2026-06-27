"use client";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#f8f9fa]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        {/* Margin left 64 untuk ngasih ruang ke Sidebar yang fixed posisinya */}
        <main className="ml-64 p-8 flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}