"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { LayoutDashboard, Users, MapPin, ClipboardList, Settings, LogOut, Leaf, FileText } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const menu = [
    { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/dashboard" },
    { name: "Kelompok Tani", icon: <Users size={18} />, path: "/dashboard/kelompok" },
    { name: "Input Stok & Produksi", icon: <ClipboardList size={18} />, path: "/dashboard/stok" },
  ];

  if (user?.role === "admin") {
    menu.push({ name: "Manajemen Akun", icon: <MapPin size={18} />, path: "/dashboard/akun" });
  }

  // LOGIC UNTUK DOWNLOAD LAPORAN CSV
  const handleGenerateReport = () => {
    // 1. Siapkan data dummy yang seolah-olah ditarik dari database
    const csvData = [
      ["Tanggal Input", "Kelompok Tani", "Komoditas", "Jumlah (KG)", "Lokasi Gudang", "Status"],
      ["2024-06-25", "Tani Mukti Sejahtera", "Beras", "1500", "Gudang Godean", "Tervalidasi"],
      ["2024-06-26", "Maju Jaya Kulon Progo", "Kedelai", "1200", "Gudang Galur", "Tervalidasi"],
      ["2024-06-27", "Handayani Gunungkidul", "Jagung", "850", "Gudang Playen", "Menunggu Validasi"],
      ["2024-06-28", "Tani Makmur Bantul", "Cabai", "450", "Gudang Imogiri", "Tervalidasi"]
    ];

    // 2. Ubah data menjadi format CSV text
    const csvContent = csvData.map(row => row.join(",")).join("\n");
    
    // 3. Buat file Blob dan trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Laporan_Stok_SITAKA_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <aside className="bg-[#9DC08B] text-white w-64 min-h-screen flex flex-col fixed left-0 top-0 shadow-lg">
      <div className="p-6 flex items-center space-x-3 mb-4">
        <div className="bg-white p-1 rounded-xl shadow-sm">
          <Leaf className="text-[#9DC08B]" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-xl leading-tight">SITAKA</h1>
          <p className="text-[9px] opacity-90 uppercase tracking-wider font-medium">DIY Supply Chain</p>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {menu.map((item, i) => {
          const isActive = pathname === item.path;
          return (
            <Link key={i} href={item.path} className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-[#E1ECC8] text-[#40513B] font-bold shadow-sm' : 'text-white hover:bg-[#7A9D68]'}`}>
              {item.icon}
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 space-y-3">
        {/* Tombol ini sekarang memanggil fungsi Download! */}
        <button onClick={handleGenerateReport} className="w-full flex items-center justify-center space-x-2 bg-[#7A9D68] p-3 rounded-xl text-sm font-semibold hover:bg-[#60824F] transition shadow-sm">
          <FileText size={18} />
          <span>Generate Report</span>
        </button>
        <div className="pt-3 space-y-1 border-t border-[#7A9D68]">
          {/* Link ini sekarang mengarah ke /dashboard/settings */}
          <Link href="/dashboard/settings" className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${pathname === '/dashboard/settings' ? 'bg-[#E1ECC8] text-[#40513B] font-bold shadow-sm' : 'text-white/90 hover:text-white hover:bg-[#7A9D68]'}`}>
            <Settings size={18} />
            <span className="text-sm font-medium">Settings</span>
          </Link>
          <button onClick={logout} className="w-full flex items-center space-x-3 p-3 text-white/90 hover:text-white hover:bg-[#7A9D68] rounded-xl transition">
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}