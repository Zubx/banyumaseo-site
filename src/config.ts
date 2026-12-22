// Data situs yang dipakai banyak halaman. Satu tempat; komponen membaca dari sini.
export const SITE = {
  nama: 'Banyumaseo',
  url: 'https://banyumaseo.id', // domain usulan, belum dibeli (2026-12-22)
  tagline: 'Website UMKM yang bisa ditemukan di Google',
  area: 'Purwokerto dan Banyumas',
  // TODO sebelum launch: nomor WA bisnis asli (format 62...). Selama masih placeholder, nomor tidak dipasang di schema.
  wa: '6280000000000',
  waPesan: 'Halo Banyumaseo, saya mau tanya soal website untuk usaha saya.',
  email: 'halo@banyumaseo.id',
  jamKerja: 'Senin-Sabtu 08.00-20.00 WIB',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '20:00' },
  priceRange: 'Rp800.000 - Rp5.000.000',
  pemilik: {
    nama: 'Zubair Abdullah',
    linkedin: 'https://www.linkedin.com/in/zubair-abdullah-672749108',
    cv: 'https://zubx.github.io/cv-zubair-abdullah/seo.html',
  },
};

export const waPlaceholder = SITE.wa.startsWith('628000');
export const waTampil = '+' + SITE.wa.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, '$1 $2-$3-$4');
export const waLink = (pesan: string = SITE.waPesan) =>
  `https://wa.me/${SITE.wa}?text=${encodeURIComponent(pesan)}`;
