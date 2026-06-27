export const DUMMY_DATA = {
  stats: {
    totalStok: 12500,
    totalKelompokTani: 45,
    stokKritis: true,
  },
  wilayah: [
    { id: 1, nama: "Bantul", produksi: 5000, stok: 1200, status: "Aman" },
    { id: 2, nama: "Sleman", produksi: 4200, stok: 300, status: "Kritis" },
    { id: 3, nama: "Gunungkidul", produksi: 3100, stok: 2100, status: "Aman" },
  ],
  kelompokTani: [
    { id: 1, nama: "Maju Jaya", ketua: "Bapak Budi", wilayah: "Bantul" },
    { id: 2, nama: "Tani Makmur", ketua: "Ibu Siti", wilayah: "Sleman" },
  ]
}; 