// Ubah data bisnis di sini
export const site = {
  name: 'Batam Anugerah Production',
  wa: '6281270703110',
  phone: '+62 0812-7070-3110',
  email: 'batamanugrahproduction@gmail.com',
  address: 'Jl. Contoh No. 1, Jakarta',
  hours: 'Senin–Sabtu, 08.00–17.00 WIB',
  area: 'Batam dan sekitarnya',
  mapQuery: 'Batam'
}
export const waLink = (text) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`

// Data Google Reviews — ganti link Google Maps, skor rating, jumlah ulasan, dan daftar ulasan asli Anda di sini
export const googleReviews = {
  rating: 5.0,
  totalReviews: 24,
  mapsUrl: 'https://maps.app.goo.gl/rMki8Uipy3HK7os39',
  writeReviewUrl: 'https://maps.app.goo.gl/rMki8Uipy3HK7os39',
  items: [
    {
      name: 'Rina & Dimas',
      date: '2 bulan lalu',
      stars: 5,
      text: 'Tenda bersih, dekorasinya rapi, dan tim datang lebih awal dari jadwal. Keluarga kami sangat puas.',
    },
    {
      name: 'Hendra S.',
      date: '3 bulan lalu',
      stars: 5,
      text: 'Tenda roder terpasang sehari sebelum acara dan kuat saat hujan deras. Harga sesuai penawaran.',
    },
    {
      name: 'Maya P.',
      date: '4 bulan lalu',
      stars: 5,
      text: 'Komunikasi cepat lewat WhatsApp dan survei lokasinya membantu kami menentukan ukuran yang pas.',
    },
  ],
}
