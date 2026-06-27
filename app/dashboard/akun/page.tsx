"use client";
import { useState } from "react";
import { useData } from "@/context/DataContext";
import { Edit, Trash2, Plus } from "lucide-react";

export default function AkunPage() {
  const { users, addUser, editUser, deleteUser } = useData();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const initialForm = { nama: "", email: "", peran: "PETUGAS LAPANGAN", wilayah: "Sleman", status: "Aktif" };
  const [formData, setFormData] = useState(initialForm);

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      editUser(editingId, formData);
    } else {
      addUser(formData);
    }
    tutupForm();
  };

  const handleEditClick = (user: any) => {
    setFormData(user);
    setEditingId(user.id);
    setShowForm(true);
  };

  const tutupForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialForm);
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Akun</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola hak akses dan informasi petugas lapangan SITAKA DIY.</p>
        </div>
        <button onClick={() => {tutupForm(); setShowForm(true);}} className="bg-[#9DC08B] text-white px-5 py-2.5 rounded-xl flex items-center space-x-2 font-semibold hover:bg-[#7A9D68] transition shadow-sm">
          <Plus size={18} /> <span>Tambah Pengguna</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSimpan} className="bg-white p-6 rounded-2xl border border-[#E1ECC8] shadow-sm grid grid-cols-2 gap-5 animate-in fade-in slide-in-from-top-4">
          <div className="col-span-2 mb-2">
            <h3 className="font-bold text-[#7A9D68]">{editingId ? 'Edit Data Pengguna' : 'Tambah Pengguna Baru'}</h3>
          </div>
          <div><label className="block text-xs font-bold text-[#7A9D68] mb-1.5 uppercase">Nama Lengkap</label><input required type="text" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} className="w-full p-2.5 border rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" /></div>
          <div><label className="block text-xs font-bold text-[#7A9D68] mb-1.5 uppercase">Email / Username</label><input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-2.5 border rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" /></div>
          <div><label className="block text-xs font-bold text-[#7A9D68] mb-1.5 uppercase">Wilayah</label><input required type="text" value={formData.wilayah} onChange={e => setFormData({...formData, wilayah: e.target.value})} className="w-full p-2.5 border rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]" /></div>
          <div>
            <label className="block text-xs font-bold text-[#7A9D68] mb-1.5 uppercase">Status</label>
            <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full p-2.5 border rounded-xl focus:border-[#9DC08B] focus:ring-1 focus:ring-[#9DC08B]">
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
          <div className="col-span-2 flex justify-end space-x-3 mt-2 border-t pt-4">
            <button type="button" onClick={tutupForm} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50">Batal</button>
            <button type="submit" className="px-5 py-2.5 bg-[#9DC08B] text-white rounded-xl text-sm font-semibold hover:bg-[#7A9D68] shadow-sm">Simpan Data</button>
          </div>
        </form>
      )}

      {/* Tabel Data Akun */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-400 uppercase bg-[#F9FAF8] border-b">
            <tr>
              <th className="px-6 py-4 font-bold">Nama Lengkap</th>
              <th className="px-6 py-4 font-bold">Email / Username</th>
              <th className="px-6 py-4 font-bold">Peran</th>
              <th className="px-6 py-4 font-bold">Wilayah Tugas</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-gray-50 hover:bg-[#F9FAF8] transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-700 flex items-center space-x-4">
                  <div className="w-9 h-9 rounded-full bg-[#E1ECC8] text-[#40513B] flex items-center justify-center font-bold text-xs">{u.nama.substring(0,2).toUpperCase()}</div>
                  <span>{u.nama}</span>
                </td>
                <td className="px-6 py-4 text-gray-500">{u.email}</td>
                <td className="px-6 py-4"><span className="bg-[#F0F5E5] text-[#40513B] px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase">{u.peran}</span></td>
                <td className="px-6 py-4 text-gray-500 font-medium">{u.wilayah}</td>
                <td className="px-6 py-4"><span className={`font-semibold ${u.status === 'Aktif' ? 'text-[#7A9D68]' : 'text-gray-400'}`}>• {u.status}</span></td>
                <td className="px-6 py-4 flex space-x-3 text-gray-400">
                  <button onClick={() => handleEditClick(u)} className="hover:text-[#9DC08B] transition bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm"><Edit size={16} /></button>
                  <button onClick={() => deleteUser(u.id)} className="hover:text-[#FF9F9F] transition bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}