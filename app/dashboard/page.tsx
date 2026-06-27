"use client";
import { useAuth } from "@/context/AuthContext";
import { AlertTriangle, Map, TrendingUp } from "lucide-react";

export default function DashboardHome() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-6xl">
      <div>
        <p className="text-sm text-gray-400 mb-1">Beranda / <span className="text-[#7A9D68] font-semibold">Dashboard Monitoring</span></p>
        <h1 className="text-2xl font-bold text-gray-800">Selamat Datang, {user?.username}</h1>
        <p className="text-lg text-gray-500">Daerah Istimewa Yogyakarta</p>
      </div>

      {user?.role === 'admin' && (
        <div className="bg-[#FFF5F5] border border-[#FFE2E2] p-5 rounded-2xl flex items-start justify-between shadow-sm">
          <div className="flex space-x-4 items-center">
            <div className="bg-[#FF9F9F] p-2.5 rounded-xl text-white"><AlertTriangle size={24} /></div>
            <div>
              <h3 className="text-[#D9534F] font-bold text-sm">Peringatan Keamanan Pangan</h3>
              <p className="text-[#D9534F]/80 text-sm mt-0.5">Stok Beras di Kabupaten Gunungkidul di bawah batas aman (15%). Diperlukan koordinasi distribusi segera.</p>
            </div>
          </div>
          <button className="bg-[#D9534F] text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-[#C9302C] transition shadow-sm">TINDAKAN</button>
        </div>
      )}

      {/* Cards Statistik */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { title: "TOTAL PRODUKSI (KG)", value: "1.248.500", icon: "🌱", color: "border-[#9DC08B]" },
          { title: "STOK BERAS SAAT INI", value: "450.200", icon: "🌾", color: "border-[#AEC3B0]" },
          { title: "STOK CABAI", value: "85.340", icon: "🌶", color: "border-[#FFB8A1]" },
          { title: "KELOMPOK TANI AKTIF", value: "342", icon: "👥", color: "border-[#E1ECC8]" },
        ].map((c, i) => (
          <div key={i} className={`bg-white p-6 rounded-2xl border border-gray-100 shadow-sm border-b-4 ${c.color} hover:-translate-y-1 transition-transform duration-300`}>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{c.title}</p>
            <h2 className="text-3xl font-bold text-gray-700 mt-2">{c.value}</h2>
          </div>
        ))}
      </div>
      
{/* Peta Asli & Grafik */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm h-72 overflow-hidden relative">
           {/* Ini iframe Google Maps asli sesuai rikues */}
           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.890735157552!2d110.36218917358059!3d-7.801391277438999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a57599a1f9397%3A0xebbf28ee280ce10f!2sTitik%20Nol%20Kilometer%20Yogyakarta!5e0!3m2!1sid!2sid!4v1782585468555!5m2!1sid!2sid" className="w-full h-full rounded-xl" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
           <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg shadow-sm border border-gray-100 text-xs font-bold text-gray-700">📍 Titik Nol KM Yogyakarta</div>
        </div>
        
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-72 flex flex-col text-sm text-gray-600">
           <h3 className="font-bold text-gray-700 mb-5">Demand vs Supply</h3>
           <div className="flex-1 flex flex-col justify-between space-y-2">
              <div>
                <p className="flex justify-between font-medium text-gray-700 mb-1">Beras <span className="text-xs text-gray-400">S: 450T / D: 420T</span></p>
                <div className="w-full bg-[#F4F6F4] h-2.5 rounded-full"><div className="bg-[#9DC08B] h-2.5 rounded-full w-[90%] shadow-sm"></div></div>
              </div>
              <div>
                <p className="flex justify-between font-medium text-gray-700 mb-1">Cabai <span className="text-xs text-gray-400">S: 85T / D: 95T</span></p>
                <div className="w-full bg-[#F4F6F4] h-2.5 rounded-full"><div className="bg-[#FFB8A1] h-2.5 rounded-full w-[70%] shadow-sm"></div></div>
              </div>
              {/* Ini Tambahan Jagung */}
              <div>
                <p className="flex justify-between font-medium text-gray-700 mb-1">Jagung <span className="text-xs text-gray-400">S: 220T / D: 180T</span></p>
                <div className="w-full bg-[#F4F6F4] h-2.5 rounded-full"><div className="bg-[#E1ECC8] h-2.5 rounded-full w-[85%] shadow-sm"></div></div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}