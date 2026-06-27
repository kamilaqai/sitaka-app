"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Leaf } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Register() {
  const [formData, setFormData] = useState({ username: "", pass: "", role: "petugas" });
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    register(formData.username, formData.pass, formData.role);
    alert("Akun berhasil dibuat! Silakan login.");
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAF8] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-10 border border-[#E1ECC8]">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white border-2 border-[#9DC08B] p-1.5 rounded-full mb-2"><Leaf className="text-[#9DC08B]" size={28} /></div>
          <h1 className="text-2xl font-bold text-gray-700">Buat Akun SITAKA</h1>
        </div>
        
        <form onSubmit={handleRegister} className="space-y-4" autoComplete="off">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Username</label>
            <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} autoComplete="new-password" placeholder="Buat username baru" className="w-full p-2.5 border rounded-lg focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Password</label>
            <input required type="password" value={formData.pass} onChange={e => setFormData({...formData, pass: e.target.value})} autoComplete="new-password" placeholder="Buat password baru" className="w-full p-2.5 border rounded-lg focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Role</label>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full p-2.5 border rounded-lg">
              <option value="petugas">Petugas Lapangan</option>
              <option value="admin">Admin Dinas</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-[#7A9D68] text-white font-medium py-3 rounded-lg hover:bg-[#60824F] mt-2 transition">Daftar Sekarang</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">Sudah punya akun? <Link href="/login" className="text-[#9DC08B] font-bold">Masuk di sini</Link></p>
      </div>
    </div>
  );
}