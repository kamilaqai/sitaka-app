"use client";
import { useAuth } from "@/context/AuthContext";
import { Search, Bell, UserCircle } from "lucide-react";

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-gray-100 h-16 flex items-center justify-between px-8 sticky top-0 z-10 ml-64 bg-opacity-90 backdrop-blur-sm">
      <div className="relative w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search city or commodity" 
          className="w-full bg-[#F9FAF8] pl-11 pr-4 py-2.5 rounded-full text-sm border border-transparent focus:outline-none focus:border-[#E1ECC8] focus:ring-2 focus:ring-[#E1ECC8]/50 transition-all"
        />
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative text-gray-400 hover:text-[#9DC08B] transition">
          <Bell size={22} />
          <span className="absolute -top-0.5 -right-0.5 bg-[#FF9F9F] border-2 border-white w-3 h-3 rounded-full"></span>
        </button>
        <div className="flex items-center space-x-3 border-l border-gray-100 pl-6">
          <div className="text-right">
            <p className="font-bold text-sm text-gray-700">{user?.username}</p>
            <p className="text-[11px] text-gray-400">{user?.role === 'admin' ? 'Provinsi DIY' : 'Petugas Lap'}</p>
          </div>
          <UserCircle size={36} className="text-[#9DC08B] opacity-80" />
        </div>
      </div>
    </header>
  );
} 