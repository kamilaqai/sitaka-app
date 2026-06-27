"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: any | null;
  login: (username: string, pass: string, role: string) => boolean;
  register: (username: string, pass: string, role: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("sitaka_user_active");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Fungsi Sign Up
  const register = (username: string, pass: string, role: string) => {
    const existingUsers = JSON.parse(localStorage.getItem("sitaka_accounts") || "[]");
    existingUsers.push({ username, pass, role, wilayah: role === "petugas" ? "Sleman" : "Semua" });
    localStorage.setItem("sitaka_accounts", JSON.stringify(existingUsers));
  };

  // Fungsi Login (Mengecek akun yang sudah dibuat)
  const login = (username: string, pass: string, role: string) => {
    const existingUsers = JSON.parse(localStorage.getItem("sitaka_accounts") || "[]");
    const foundUser = existingUsers.find((u: any) => u.username === username && u.pass === pass && u.role === role);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("sitaka_user_active", JSON.stringify(foundUser));
      router.push(`/dashboard`);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sitaka_user_active");
    router.push("/login");
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};