// Paket yang tampil di situs. Harga = batas bawah ("mulai") dari paket-harga.md di workspace privat.
// Ubah harga di sana dulu, lalu samakan di sini.
export type Paket = {
  id: string; nama: string; untuk: string; harga: string; hargaAngka: number;
  satuan: string; isi: string[]; waktu: string; unggulan?: boolean; perBulan?: boolean;
};

export const paketWebsite: Paket[] = [
  {
    id: 'landing', nama: 'Landing page', untuk: 'Satu halaman, cocok untuk usaha yang baru mulai atau promosi satu produk',
    harga: 'Rp800 ribu', hargaAngka: 800000, satuan: 'sekali bayar',
    isi: ['1 halaman, rapi dibuka di HP', 'Tombol WhatsApp dan peta lokasi', 'SEO dasar: judul, deskripsi, dan info usaha untuk Google', 'Didaftarkan ke Google Search Console', 'Hosting gratis di Cloudflare, tanpa biaya bulanan', '2 kali revisi'],
    waktu: 'Selesai 1–2 minggu setelah bahan lengkap',
  },
  {
    id: 'company-profile', nama: 'Company profile', untuk: '5–7 halaman untuk usaha yang ingin terlihat lebih meyakinkan',
    harga: 'Rp2 juta', hargaAngka: 2000000, satuan: 'sekali bayar', unggulan: true,
    isi: ['5–7 halaman: beranda, tentang, layanan, galeri, kontak', 'Pembuatan atau perapian Google Business Profile', 'Form kontak dan tombol WhatsApp', 'SEO dasar di tiap halaman, plus Search Console', 'Hosting gratis di Cloudflare, tanpa biaya bulanan', 'Panduan singkat cara mengedit', '2 kali revisi'],
    waktu: 'Selesai 3–4 minggu setelah bahan lengkap',
  },
];

export const paketSeo: Paket[] = [
  {
    id: 'google-maps', nama: 'Google Maps', untuk: 'Untuk usaha yang belum punya website, atau ingin mulai dari Google Maps', harga: 'Rp300 ribu', hargaAngka: 300000, satuan: '/bulan', perBulan: true,
    isi: ['Perapian profil: kategori, deskripsi, jam buka, layanan', 'Unggah foto usaha dari Anda tiap bulan', '2 postingan update per bulan di profil', 'Link minta ulasan dan contoh balasan ulasan', 'Laporan 1 halaman: dilihat, telepon, permintaan rute'],
    waktu: 'Kontrak minimal 3 bulan, tidak perlu punya website',
  },
  {
    id: 'rawat', nama: 'SEO Rawat', untuk: 'Untuk website yang sudah ada dan perlu dirawat', harga: 'Rp500 ribu', hargaAngka: 500000, satuan: '/bulan', perBulan: true,
    isi: ['Semua isi paket Google Maps', 'Pengecekan Search Console tiap bulan', 'Perbaikan teknis ringan di website', 'Laporan bulanan 1 halaman'],
    waktu: 'Kontrak minimal 3 bulan',
  },
  {
    id: 'tumbuh', nama: 'SEO Tumbuh', untuk: 'Untuk usaha yang ingin muncul di lebih banyak pencarian', harga: 'Rp1,5 juta', hargaAngka: 1500000, satuan: '/bulan', perBulan: true, unggulan: true,
    isi: ['Semua isi paket Rawat', 'Riset kata kunci lokal', '2 artikel per bulan', 'Perbaikan 2 halaman lama per bulan', 'Penautan antarhalaman'],
    waktu: 'Kontrak minimal 3 bulan',
  },
  {
    id: 'lengkap', nama: 'SEO Lengkap', untuk: 'Untuk usaha dengan persaingan ketat di Google', harga: 'Rp3 juta', hargaAngka: 3000000, satuan: '/bulan', perBulan: true,
    isi: ['Semua isi paket Tumbuh', '4 artikel per bulan', 'Audit konten', 'Upaya mendapat tautan dari situs lain, 1 per bulan', 'Rapat bulanan (online)'],
    waktu: 'Kontrak minimal 3 bulan',
  },
];

export const langkahRingkas = [
  { judul: 'Konsultasi', isi: 'Ngobrol lewat WA sekitar 15 menit soal usaha Anda, siapa pembelinya, dan apa yang sudah Anda punya.' },
  { judul: 'Penawaran', isi: 'Anda menerima rincian pekerjaan, harga, dan jadwal secara tertulis. Belum ada biaya apa pun sampai Anda setuju.' },
  { judul: 'Pengerjaan', isi: 'Draf pertama kami kirim berupa link yang bisa Anda buka di HP. Ada 2 kali revisi.' },
  { judul: 'Serah terima', isi: 'Semua akses kami serahkan atas nama Anda, lengkap dengan catatan skor kecepatan website.' },
];
