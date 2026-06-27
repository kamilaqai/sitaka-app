"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Leaf } from "lucide-react";
import Link from "next/link";

export default function Login() {
  const [formData, setFormData] = useState({ username: "", pass: "", role: "petugas" });
  const { login } = useAuth();
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(formData.username, formData.pass, formData.role);
    if (!success) setError("Username, Password, atau Role salah/belum terdaftar!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAF8] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-10 border border-[#E1ECC8]">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center space-x-2 mb-2">
            <div className="bg-white border-2 border-[#9DC08B] p-1.5 rounded-full"><Leaf className="text-[#9DC08B]" size={28} /></div>
            <div><h1 className="text-2xl font-bold text-gray-700 tracking-wide">SITAKA</h1><p className="text-[10px] text-gray-500 font-semibold tracking-widest uppercase">DIY Supply Chain</p></div>
          </div>
        </div>
        
        {error && <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg mb-4 text-center border border-red-100">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4" autoComplete="off">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Username</label>
            <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} autoComplete="new-password" placeholder="Masukkan username" className="w-full p-2.5 border rounded-lg focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Password</label>
            <input required type="password" value={formData.pass} onChange={e => setFormData({...formData, pass: e.target.value})} autoComplete="new-password" placeholder="Masukkan password" className="w-full p-2.5 border rounded-lg focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Role</label>
            <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full p-2.5 border rounded-lg">
              <option value="petugas">Petugas Lapangan</option>
              <option value="admin">Admin Dinas</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-[#9DC08B] text-white font-medium py-3 rounded-lg hover:bg-[#7A9D68] mt-2 transition">Login →]</button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6 border-t pt-6">Belum punya akun? <Link href="/register" className="text-[#9DC08B] font-bold hover:underline">Sign Up dulu</Link></p>
      </div>
    </div>
  );
}