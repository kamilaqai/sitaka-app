"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Calendar, MapPin, TrendingUp, Home, History, Edit2, Plus, AlignLeft } from "lucide-react";

export default function StokPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  // Form State
  const [formData, setFormData] = useState({
    kelompok: "",
    komoditas: "",
    tanggal: "",
    jumlah: "",
    lokasi: "",
  });

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Data stok berhasil disimpan!\nKomoditas: ${formData.komoditas}\nJumlah: ${formData.jumlah} KG`);
    // Reset form
    setFormData({ kelompok: "", komoditas: "", tanggal: "", jumlah: "", lokasi: "" });
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          Input Data Produksi & Stok Gudang
          {isAdmin && (
            <span className="bg-red-50 text-red-600 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-red-100 flex items-center">
              🛡️ Admin Mode
            </span>
          )}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Pastikan data yang diinput telah divalidasi oleh ketua kelompok tani setempat.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className={`grid grid-cols-1 gap-6 ${isAdmin ? 'lg:grid-cols-3' : 'max-w-4xl'}`}>
        
        {/* Kolom Kiri: Form & Stats (Membesar jika Petugas) */}
        <div className={`space-y-6 ${isAdmin ? 'lg:col-span-2' : ''}`}>
          
          {/* Box Form */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#F9FAF8] px-6 py-4 border-b border-gray-200 flex items-center space-x-2">
              <AlignLeft size={18} className="text-[#7A9D68]" />
              <h3 className="font-bold text-gray-700">Formulir Entri Stok Baru</h3>
            </div>
            
            <form onSubmit={handleSimpan} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Pilih Kelompok Tani</label>
                  <select required value={formData.kelompok} onChange={e => setFormData({...formData, kelompok: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] text-sm text-gray-700 bg-white">
                    <option value="">Pilih Kelompok...</option>
                    <option value="1">Tani Mukti Sejahtera</option>
                    <option value="2">Maju Jaya Kulon Progo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Jenis Komoditas</label>
                  <select required value={formData.komoditas} onChange={e => setFormData({...formData, komoditas: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] text-sm text-gray-700 bg-white">
                    <option value="">Pilih Komoditas...</option>
                    <option value="Beras">Beras</option>
                    <option value="Jagung">Jagung</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Tanggal Panen/Input</label>
                  <div className="relative">
                    <input required type="date" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] text-sm text-gray-700" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Jumlah Produksi (KG)</label>
                  <div className="relative flex items-center">
                    <input required type="number" min="0" placeholder="Contoh: 1500" value={formData.jumlah} onChange={e => setFormData({...formData, jumlah: e.target.value})} className="w-full p-2.5 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] text-sm" />
                    <span className="absolute right-4 text-xs font-bold text-gray-400">KG</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Lokasi Gudang Penyimpanan</label>
                  <div className="relative">
                    <input required type="text" placeholder="Nama Gudang / Titik Kumpul" value={formData.lokasi} onChange={e => setFormData({...formData, lokasi: e.target.value})} className="w-full p-2.5 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] text-sm" />
                    <MapPin size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">Sisa Stok Saat Ini</label>
                  <div className="relative flex items-center">
                    <input type="text" disabled value="2450" className="w-full p-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-600 font-bold text-sm" />
                    <span className="absolute right-4 text-xs font-bold text-gray-400">KG (System)</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end items-center space-x-3 border-t pt-5">
                <button type="button" className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-[#7A9D68] text-white rounded-xl text-sm font-bold hover:bg-[#60824F] transition flex items-center space-x-2">
                  <History size={16} /> <span>Simpan Data</span>
                </button>
              </div>
            </form>
          </div>

          {/* Bottom Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center space-x-4">
              <div className="bg-[#E1ECC8] p-3 rounded-full text-[#7A9D68]"><TrendingUp size={24} /></div>
              <div>
                <p className="text-xs font-bold text-gray-500">Total Produksi Bulan Ini</p>
                <p className="text-2xl font-bold text-gray-800">12.450 <span className="text-sm font-medium text-gray-500">kg</span></p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center space-x-4">
              <div className="bg-[#F5E6CC] p-3 rounded-full text-[#A67B40]"><Home size={24} /></div>
              <div>
                <p className="text-xs font-bold text-gray-500">Kapasitas Gudang Terpakai</p>
                <p className="text-2xl font-bold text-gray-800">68%</p>
              </div>
            </div>
          </div>

        </div>

        {/* Kolom Kanan: Recent Activities (HANYA MUNCUL JIKA ADMIN) */}
        {isAdmin && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm lg:col-span-1 p-6 h-fit">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <div className="flex items-center space-x-2">
                <History size={18} className="text-[#7A9D68]" />
                <h3 className="font-bold text-gray-700">Recent Activities</h3>
              </div>
              <a href="#" className="text-xs font-bold text-[#9DC08B] hover:underline">Lihat Semua</a>
            </div>

            <div className="space-y-6">
              {/* Activity 1 */}
              <div className="relative pl-4 border-l-2 border-gray-100">
                <div className="absolute -left-1.5 top-0 w-3 h-3 bg-[#E1ECC8] rounded-full border-2 border-white"></div>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="font-bold text-sm text-gray-800">Budi Mansur</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">15 Menit Yang Lalu</p>
                  </div>
                  <span className="bg-[#E1ECC8] text-[#40513B] px-2 py-0.5 rounded text-[10px] font-bold">STOK MASUK</span>
                </div>
                <p className="text-xs text-gray-600 mt-2">Input 800kg Beras Ciherang dari Kelompok Tani Mulyo.</p>
                <p className="text-[10px] text-gray-400 flex items-center mt-2"><MapPin size={10} className="mr-1"/> Gudang Imogiri, Bantul</p>
                <button className="mt-3 text-xs text-gray-400 font-bold flex items-center hover:text-[#9DC08B]"><Edit2 size={10} className="mr-1"/> Edit Entry</button>
              </div>

              {/* Activity 2 */}
              <div className="relative pl-4 border-l-2 border-gray-100">
                <div className="absolute -left-1.5 top-0 w-3 h-3 bg-[#FFE2E2] rounded-full border-2 border-white"></div>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <p className="font-bold text-sm text-gray-800">Siti Purwanti</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">1 Jam Yang Lalu</p>
                  </div>
                  <span className="bg-[#A67B40] text-white px-2 py-0.5 rounded text-[10px] font-bold">PENYESUAIAN</span>
                </div>
                <p className="text-xs text-gray-600 mt-2">Update sisa stok jagung pipil di Gudang Sleman Timur (-150kg).</p>
                <p className="text-[10px] text-gray-400 flex items-center mt-2"><MapPin size={10} className="mr-1"/> Gudang Kalasan</p>
                <button className="mt-3 text-xs text-gray-400 font-bold flex items-center hover:text-[#9DC08B]"><Edit2 size={10} className="mr-1"/> Edit Entry</button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Floating Action Button (HANYA MUNCUL JIKA PETUGAS) */}
      {!isAdmin && (
        <button className="fixed bottom-10 right-10 bg-[#40513B] text-white p-4 rounded-full shadow-xl hover:bg-[#2d3a29] transition transform hover:scale-105 z-50">
          <Plus size={28} />
        </button>
      )}

    </div>
  );
}