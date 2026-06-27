"use client";
import { useState } from "react";
import { Search, Plus, Edit, Eye, Filter, TrendingUp } from "lucide-react";

// Data Awal Dummy
const initialGroups = [
  { id: 1, nama: "Tani Mukti Sejahtera", lokasi: "Sleman - Godean", ketua: "Bp. Subagyo", anggota: 42, komoditas: "Padi Varietas IR64", status: "STABLE" },
  { id: 2, nama: "Maju Jaya Kulon Progo", lokasi: "Kulon Progo - Galur", ketua: "Bp. Hardianto", anggota: 28, komoditas: "Kedelai", status: "CRITICAL" },
  { id: 3, nama: "Handayani Gunungkidul", lokasi: "Gunungkidul - Playen", ketua: "Bp. Sugeng", anggota: 56, komoditas: "Jagung Hibrida", status: "STABLE" },
];

export default function KelompokPage() {
  const [groups, setGroups] = useState(initialGroups);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterKab, setFilterKab] = useState("Semua Wilayah");
  const [filterKomoditas, setFilterKomoditas] = useState("Semua Komoditas");
  
  // State untuk Form Tambah Data
  const [showForm, setShowForm] = useState(false);
  const initialForm = { nama: "", lokasi: "Sleman", ketua: "", anggota: "", komoditas: "Beras", status: "STABLE" };
  const [formData, setFormData] = useState(initialForm);

  // Logic Pencarian & Filter
  const filteredGroups = groups.filter(g => {
    const matchSearch = g.nama.toLowerCase().includes(searchQuery.toLowerCase()) || g.ketua.toLowerCase().includes(searchQuery.toLowerCase());
    const matchKab = filterKab === "Semua Wilayah" || g.lokasi.includes(filterKab);
    const matchKomoditas = filterKomoditas === "Semua Komoditas" || g.komoditas.toLowerCase().includes(filterKomoditas.toLowerCase());
    return matchSearch && matchKab && matchKomoditas;
  });

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    const newGroup = { ...formData, id: Date.now(), anggota: Number(formData.anggota) };
    setGroups([...groups, newGroup]);
    setShowForm(false);
    setFormData(initialForm);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Data Kelompok Tani DIY</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola dan pantau informasi kelompok tani di seluruh wilayah Daerah Istimewa Yogyakarta.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-[#9DC08B] text-white px-5 py-2.5 rounded-xl flex items-center space-x-2 font-semibold hover:bg-[#7A9D68] transition shadow-sm">
          <Plus size={18} /> <span>Tambah Kelompok Tani</span>
        </button>
      </div>

      {/* Form Tambah Data (Muncul saat tombol diklik) */}
      {showForm && (
        <form onSubmit={handleSimpan} className="bg-white p-6 rounded-2xl border border-[#E1ECC8] shadow-sm grid grid-cols-1 md:grid-cols-3 gap-5 animate-in fade-in slide-in-from-top-4">
          <div className="col-span-1 md:col-span-3 mb-2 border-b pb-2">
            <h3 className="font-bold text-[#7A9D68]">Formulir Tambah Kelompok Tani</h3>
          </div>
          <div><label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Kelompok</label><input required type="text" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] outline-none" /></div>
          <div><label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Ketua</label><input required type="text" value={formData.ketua} onChange={e => setFormData({...formData, ketua: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] outline-none" /></div>
          <div><label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Jumlah Anggota</label><input required type="number" value={formData.anggota} onChange={e => setFormData({...formData, anggota: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] outline-none" /></div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Kabupaten/Kota</label>
            <select value={formData.lokasi} onChange={e => setFormData({...formData, lokasi: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] outline-none">
              <option value="Sleman">Sleman</option><option value="Bantul">Bantul</option><option value="Gunungkidul">Gunungkidul</option><option value="Kulon Progo">Kulon Progo</option><option value="Kota Yogyakarta">Kota Yogyakarta</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Komoditas</label>
            <select value={formData.komoditas} onChange={e => setFormData({...formData, komoditas: e.target.value})} className="w-full p-2.5 border border-gray-200 rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B] outline-none">
              <option value="Beras">Beras / Padi</option><option value="Jagung">Jagung</option><option value="Kedelai">Kedelai</option><option value="Cabai">Cabai</option>
            </select>
          </div>
          <div className="flex items-end justify-end space-x-3">
            <button type="button" onClick={() => setShowForm(false)} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 w-full md:w-auto">Batal</button>
            <button type="submit" className="px-5 py-2.5 bg-[#9DC08B] text-white rounded-xl text-sm font-semibold hover:bg-[#7A9D68] w-full md:w-auto">Simpan</button>
          </div>
        </form>
      )}

      {/* Cards Statistik */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: "TOTAL KELOMPOK", val: "1,248", trend: "+12%" },
          { title: "ANGGOTA AKTIF", val: "42,500", trend: "+5%" },
          { title: "WILAYAH SLEMAN", val: "412", subtitle: "Kelompok" },
          { title: "WILAYAH BANTUL", val: "386", subtitle: "Kelompok" },
        ].map((c, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-4">{c.title}</p>
            <div className="flex justify-between items-end">
              <h2 className="text-3xl font-bold text-gray-800">{c.val}</h2>
              {c.trend ? (
                <span className="text-[#9DC08B] text-xs font-bold flex items-center"><TrendingUp size={14} className="mr-1"/>{c.trend}</span>
              ) : (
                <span className="text-gray-400 text-xs font-medium">{c.subtitle}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Filter & Table Section */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar Filter */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 bg-white">
          <div className="flex-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">Cari Kelompok</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Masukkan nama kelompok tani..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]"
              />
            </div>
          </div>
          <div className="w-full md:w-48">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">Kabupaten/Kota</label>
            <select value={filterKab} onChange={(e) => setFilterKab(e.target.value)} className="w-full p-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#9DC08B]">
              <option value="Semua Wilayah">Semua Wilayah</option>
              <option value="Sleman">Sleman</option>
              <option value="Bantul">Bantul</option>
              <option value="Gunungkidul">Gunungkidul</option>
              <option value="Kulon Progo">Kulon Progo</option>
              <option value="Yogyakarta">Kota Yogyakarta</option>
            </select>
          </div>
          <div className="w-full md:w-48">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1 block">Komoditas</label>
            <div className="flex space-x-2">
              <select value={filterKomoditas} onChange={(e) => setFilterKomoditas(e.target.value)} className="w-full p-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#9DC08B]">
                <option value="Semua Komoditas">Pilih Komoditas</option>
                <option value="Padi">Padi / Beras</option>
                <option value="Jagung">Jagung</option>
                <option value="Kedelai">Kedelai</option>
                <option value="Cabai">Cabai</option>
              </select>
              <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500"><Filter size={18} /></button>
            </div>
          </div>
        </div>

        {/* Tabel */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-[11px] text-gray-500 uppercase bg-[#F9FAF8] border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-bold tracking-wider">Nama Kelompok</th>
                <th className="px-6 py-4 font-bold tracking-wider">Lokasi / Kabupaten</th>
                <th className="px-6 py-4 font-bold tracking-wider">Ketua Kelompok</th>
                <th className="px-6 py-4 font-bold tracking-wider">Jumlah Anggota</th>
                <th className="px-6 py-4 font-bold tracking-wider">Komoditas Utama</th>
                <th className="px-6 py-4 font-bold tracking-wider">Status</th>
                <th className="px-6 py-4 font-bold tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredGroups.length > 0 ? (
                filteredGroups.map((g) => (
                  <tr key={g.id} className="border-b border-gray-50 hover:bg-[#F9FAF8] transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800">{g.nama}</td>
                    <td className="px-6 py-4 text-gray-600">{g.lokasi}</td>
                    <td className="px-6 py-4 text-gray-600">{g.ketua}</td>
                    <td className="px-6 py-4 text-gray-600">{g.anggota} Orang</td>
                    <td className="px-6 py-4 text-gray-600">{g.komoditas}</td>
                    <td className="px-6 py-4">
                      {g.status === "STABLE" ? (
                        <span className="bg-[#E1ECC8] text-[#40513B] px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">STABLE</span>
                      ) : (
                        <span className="bg-[#FFB8A1] text-[#D9534F] px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">CRITICAL</span>
                      )}
                    </td>
                    <td className="px-6 py-4 flex space-x-2 text-gray-400">
                      <button className="hover:text-[#9DC08B] transition p-1.5"><Edit size={18} /></button>
                      <button className="hover:text-[#9DC08B] transition p-1.5"><Eye size={18} /></button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">Tidak ada kelompok tani yang sesuai pencarian.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Dummy */}
        <div className="p-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500 bg-white">
          <span>Menampilkan 1 - {filteredGroups.length} dari {groups.length} data</span>
          <div className="flex space-x-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50">&lt;</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#40513B] text-white font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}