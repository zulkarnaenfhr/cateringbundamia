// Data diambil dari profil Instagram @catering_bundamia
export const SITE_URL = 'https://cateringbundamia.vercel.app'

export const business = {
  name: 'Catering Bunda Mia',
  brand: 'Bunda Catering & Bake',
  owner: 'Mia Finggary',
  tagline: 'Makan enak, makan sehat',
  since: 2011,
  address: 'Perumahan Park Royal Regency, Buduran, Sidoarjo, Jawa Timur',
  locality: 'Buduran',
  city: 'Sidoarjo',
  region: 'Jawa Timur',
  phoneDisplay: '0838-5645-1974',
  phoneIntl: '6283856451974',
  email: 'Fahrizulkarnaen1@gmail.com',
  instagram: 'https://www.instagram.com/catering_bundamia/',
  instagramHandle: '@catering_bundamia',
  threads: 'https://www.threads.com/@catering_bundamia',
}

export const waLink = (text = 'Halo Bunda Mia, saya ingin tanya-tanya soal pesanan catering 😊') =>
  `https://wa.me/${business.phoneIntl}?text=${encodeURIComponent(text)}`

export type MenuItem = {
  id: string
  title: string
  tag: string
  desc: string
  image?: string
  alt: string
  points: string[]
}

export const menu: MenuItem[] = [
  {
    id: 'nasi-kotak',
    title: 'Nasi Kotak',
    tag: 'Paling dicari',
    desc: 'Nasi putih pulen, lauk ayam bumbu, mie goreng, sayur segar dan sambal — dikemas rapi per porsi, siap dibagikan di acara Anda.',
    image: '/images/ig/nasi-kotak.jpg',
    alt: 'Deretan nasi kotak Catering Bunda Mia berisi nasi, ayam bumbu, mie, dan sayur',
    points: ['Arisan & pengajian', 'Rapat kantor', 'Syukuran keluarga'],
  },
  {
    id: 'puding-buah',
    title: 'Puding Ukir Buah',
    tag: 'Signature',
    desc: 'Puding susu lembut dihias ukiran buah segar — stroberi, kiwi, jeruk, kelengkeng dan anggur — lengkap dengan vla dalam botol.',
    image: '/images/ig/puding-buah.jpg',
    alt: 'Puding susu dengan hiasan ukiran buah stroberi, kiwi, jeruk dan kelengkeng',
    points: ['Buah segar diukir tangan', 'Vla botol terpisah', 'Cantik untuk hantaran'],
  },
  {
    id: 'puding-ulang-tahun',
    title: 'Puding Ulang Tahun',
    tag: 'Bisa custom',
    desc: 'Puding coklat dengan tulisan nama, angka usia dan hiasan buah — alternatif kue ulang tahun yang segar dan disukai semua umur.',
    image: '/images/ig/puding-ulang-tahun-atas.jpg',
    alt: 'Puding coklat ulang tahun dengan tulisan nama, topper Happy Birthday dan hiasan buah',
    points: ['Tulis nama & angka', 'Topper Happy Birthday', 'Pilihan rasa'],
  },
  {
    id: 'puding-coklat',
    title: 'Puding Coklat Cetak',
    tag: 'Favorit keluarga',
    desc: 'Puding coklat cetakan bundt dengan taburan coklat — pas untuk suguhan tamu, oleh-oleh, atau pesanan dalam jumlah banyak.',
    image: '/images/ig/puding-coklat.jpg',
    alt: 'Deretan puding coklat cetakan bundt dalam wadah plastik bening',
    points: ['Pesan satuan / banyak', 'Wadah mika rapi', 'Cocok untuk suguhan'],
  },
]

export const occasions = [
  'Nasi Kotak',
  'Puding Ukir Buah',
  'Puding Ulang Tahun',
  'Arisan',
  'Pengajian',
  'Syukuran',
  'Acara Kantor',
  'Hantaran',
  'Ulang Tahun',
]

export const gallery = [
  { src: '/images/ig/puding-ulang-tahun.jpg', alt: 'Puding coklat ulang tahun dengan angka lilin dan vla botol Bunda Catering & Bake' },
  { src: '/images/ig/puding-buah.jpg', alt: 'Puding susu ukir buah dengan stiker Bunda Catering & Bake' },
  { src: '/images/ig/puding-display.jpg', alt: 'Puding ulang tahun di dapur Bunda Mia dengan hiasan bingkai' },
  { src: '/images/ig/puding-coklat.jpg', alt: 'Puding coklat cetak siap diantar' },
  { src: '/images/ig/puding-ulang-tahun-atas.jpg', alt: 'Tampak atas puding ulang tahun bertuliskan nama' },
  { src: '/images/ig/nasi-kotak.jpg', alt: 'Nasi kotak lengkap dengan lauk ayam' },
]

export const faqs = [
  {
    q: 'Bagaimana cara memesan di Catering Bunda Mia?',
    a: 'Cukup isi formulir pemesanan di halaman ini atau langsung chat WhatsApp ke 0838-5645-1974. Sebutkan menu, jumlah porsi, tanggal dan alamat pengiriman — Bunda akan membalas dengan detail harga.',
  },
  {
    q: 'Berapa hari sebelumnya saya harus memesan?',
    a: 'Untuk puding ulang tahun dan pesanan kecil, sebaiknya 1–2 hari sebelumnya. Untuk nasi kotak dalam jumlah banyak atau acara besar, pesan minimal 3 hari sebelumnya agar bahan bisa disiapkan segar.',
  },
  {
    q: 'Area mana saja yang dilayani?',
    a: 'Dapur kami berada di Park Royal Regency, Buduran, Sidoarjo. Kami melayani area Sidoarjo dan sekitarnya — untuk area lain silakan tanyakan via WhatsApp.',
  },
  {
    q: 'Apakah puding ulang tahun bisa ditulis nama?',
    a: 'Bisa. Puding ulang tahun dapat ditulis nama, angka usia, dan diberi topper “Happy Birthday” serta hiasan ukiran buah segar.',
  },
  {
    q: 'Apakah makanannya dibuat fresh?',
    a: 'Ya. Sesuai motto kami “makan enak, makan sehat”, setiap pesanan dimasak dan dibuat di hari yang sama dengan bahan segar pilihan.',
  },
]
