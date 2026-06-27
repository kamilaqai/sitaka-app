"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { User, Lock, Save, Trash2, AlertTriangle } from "lucide-react";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({
    username: user?.username || "",
    passwordLama: "",
    passwordBaru: ""
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi update data di LocalStorage
    const accounts = JSON.parse(localStorage.getItem("sitaka_accounts") || "[]");
    const accountIndex = accounts.findIndex((u: any) => u.username === user?.username);
    
    if (accountIndex !== -1) {
      accounts[accountIndex].username = formData.username;
      if (formData.passwordBaru) {
        accounts[accountIndex].pass = formData.passwordBaru;
      }
      localStorage.setItem("sitaka_accounts", JSON.stringify(accounts));
      
      alert("Profil berhasil diperbarui! Silakan login ulang dengan data baru.");
      logout(); // Paksa user login ulang
    }
  };

  const handleDeleteAccount = () => {
    const confirmDelete = window.confirm("⚠️ PERINGATAN BUKAN MAIN-MAIN!\n\nApakah Anda YAKIN ingin menghapus akun ini secara permanen? Data tidak dapat dikembalikan.");
    
    if (confirmDelete) {
      const accounts = JSON.parse(localStorage.getItem("sitaka_accounts") || "[]");
      const filteredAccounts = accounts.filter((u: any) => u.username !== user?.username);
      localStorage.setItem("sitaka_accounts", JSON.stringify(filteredAccounts));
      
      alert("Akun telah dihapus secara permanen. Sayonara!");
      logout(); // Lempar ke halaman login
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Pengaturan Akun</h1>
        <p className="text-sm text-gray-500 mt-1">Kelola preferensi profil dan keamanan akun Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* KOLOM KIRI: Form Update */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-[#7A9D68] mb-6 flex items-center"><User size={20} className="mr-2"/> Ubah Profil & Password</h2>
            
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Username Anda</label>
                <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-2 focus:ring-[#9DC08B]/20 text-gray-700" />
              </div>
              <div className="pt-4 border-t border-gray-50">
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Password Saat Ini (Opsional)</label>
                <input type="password" placeholder="Masukkan password lama" value={formData.passwordLama} onChange={e => setFormData({...formData, passwordLama: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-2 focus:ring-[#9DC08B]/20 text-gray-700" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 uppercase">Password Baru</label>
                <input type="password" placeholder="Biarkan kosong jika tidak ingin mengubah password" value={formData.passwordBaru} onChange={e => setFormData({...formData, passwordBaru: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#9DC08B] focus:ring-2 focus:ring-[#9DC08B]/20 text-gray-700" />
              </div>
              
              <div className="pt-4">
                <button type="submit" className="w-full bg-[#9DC08B] text-white font-bold py-3 rounded-xl hover:bg-[#7A9D68] transition flex justify-center items-center space-x-2">
                  <Save size={18} /> <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* KOLOM KANAN: Danger Zone */}
        <div className="md:col-span-1">
          <div className="bg-[#FFF5F5] p-6 rounded-2xl border border-[#FFE2E2] shadow-sm">
            <div className="flex items-center space-x-2 text-[#D9534F] mb-4">
              <AlertTriangle size={24} />
              <h2 className="text-lg font-bold">Danger Zone</h2>
            </div>
            <p className="text-sm text-[#D9534F]/80 mb-6">
              Setelah Anda menghapus akun, tidak ada jalan kembali. Tolong pertimbangkan dengan matang.
            </p>
            <button onClick={handleDeleteAccount} className="w-full bg-white border border-[#D9534F] text-[#D9534F] font-bold py-3 rounded-xl hover:bg-[#D9534F] hover:text-white transition flex justify-center items-center space-x-2">
              <Trash2 size={18} /> <span>Hapus Akun Saya</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}