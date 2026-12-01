// Data diambil dari profil Instagram @catering_bundamia (2.400+ postingan sejak 2011)
export const SITE_URL = 'https://cateringbundamia.vercel.app'

export const business = {
  name: 'Catering Bunda Mia',
  brand: 'Bunda Catering & Bake',
  owner: 'Mia Finggary',
  tagline: 'Makan enak, makan sehat',
  since: 2011,
  street: 'Perumahan Park Royal Regency Blok Q2 No. 27',
  address: 'Park Royal Regency Q2-27, Buduran, Sidoarjo, Jawa Timur',
  locality: 'Buduran',
  city: 'Sidoarjo',
  region: 'Jawa Timur',
  lat: -7.4284167,
  lng: 112.7094658,
  phoneDisplay: '0838-5645-1974',
  phoneIntl: '6283856451974',
  email: 'Fahrizulkarnaen1@gmail.com',
  instagram: 'https://www.instagram.com/catering_bundamia/',
  instagramHandle: '@catering_bundamia',
  threads: 'https://www.threads.com/@catering_bundamia',
  posts: '2.400+',
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${business.lat},${business.lng}`
export const mapsEmbed = `https://maps.google.com/maps?q=${business.lat},${business.lng}&z=17&output=embed`

export const waLink = (text = 'Halo Bunda Mia, saya ingin tanya-tanya soal pesanan catering 😊') =>
  `https://wa.me/${business.phoneIntl}?text=${encodeURIComponent(text)}`

export type SegmentId = 'kantor' | 'prasmanan' | 'dessert'

export type Photo = {
  file: string // nama file di /images/menu tanpa ekstensi
  segment: SegmentId
  title: string
  caption: string
}

export const img = (file: string, small = false) => `/images/menu/${file}${small ? '-sm' : ''}.webp`

export const photos: Photo[] = [
  // ——— Catering Kantor ———
  { file: 'kantor-nasi-box-ayam-bakar', segment: 'kantor', title: 'Nasi Box Ayam Bakar Madu', caption: 'Paha ayam bakar madu yang mengilap, nasi pulen berhias bunga, urap & acar segar. Makan siang kantor yang bikin rapat jadi lebih semangat.' },
  { file: 'kantor-bento-premium', segment: 'kantor', title: 'Bento Premium Komplet', caption: 'Satu kotak, semua ada: ayam bakar, sambal goreng kentang, bihun, puding, buah jeruk & kerupuk udang. Cocok untuk tamu VIP.' },
  { file: 'kantor-nasi-box-ayam-bakar-sambal', segment: 'kantor', title: 'Nasi Box Ayam Bakar Rica', caption: 'Ayam bakar bumbu rica, kentang mustofa, bihun goreng dan timun ukir — tersusun rapi dalam ratusan kotak, tepat waktu.' },
  { file: 'kantor-bento-udang-galah', segment: 'kantor', title: 'Bento Udang & Ayam Bumbu', caption: 'Udang galah goreng, ayam bumbu kuning, spaghetti, dessert dan buah anggur. Kelas hotel, rasa rumahan.' },
  { file: 'kantor-bento-ayam-goreng', segment: 'kantor', title: 'Bento Box Ayam Goreng', caption: 'Bento hitam elegan berisi ayam goreng, capcay, mie dan sambal — rapi untuk meeting, training, maupun seminar.' },
  { file: 'kantor-nasi-box-massal', segment: 'kantor', title: 'Nasi Box Skala Besar', caption: 'Pesan 50, 200, sampai 500 kotak? Siap. Setiap kotak dimasak segar di hari yang sama dan dikemas higienis.' },
  { file: 'kantor-bento-kerupuk', segment: 'kantor', title: 'Bento Nasi Gurih', caption: 'Nasi gurih dengan ayam goreng, mie, telur, kerupuk & sambal terpisah — favorit untuk acara kantor dan pengajian.' },
  { file: 'kantor-nasi-box-mie', segment: 'kantor', title: 'Nasi Box Mie & Ayam Crispy', caption: 'Kombinasi klasik yang tak pernah salah: nasi putih, ayam crispy, mie goreng dan sayur segar.' },
  { file: 'kantor-nasi-box-chicken-roll', segment: 'kantor', title: 'Nasi Box Chicken Roll', caption: 'Chicken roll lembut, empal, tumis sayur dan sambal — variasi menu yang bikin karyawan nggak bosan.' },
  { file: 'kantor-nasi-box-empal', segment: 'kantor', title: 'Nasi Box Empal & Perkedel', caption: 'Empal empuk manis gurih, perkedel kentang, sambal goreng dan lalapan. Rasa Jawa Timur yang otentik.' },
  { file: 'kantor-nasi-box-rendang', segment: 'kantor', title: 'Nasi Box Rendang', caption: 'Rendang daging dimasak berjam-jam hingga bumbunya meresap, lengkap dengan udang goreng dan timun ukir.' },
  { file: 'kantor-nasi-box-sate', segment: 'kantor', title: 'Nasi Box Sate Ayam', caption: 'Sate ayam bakar, urap kelapa, sambal goreng ati — pilihan spesial untuk syukuran kantor.' },
  { file: 'kantor-nasi-box-merah-putih', segment: 'kantor', title: 'Nasi Box Lauk Komplet', caption: 'Semur, mie, tumis dan sambal merah dalam satu kotak. Porsi kenyang, harga bersahabat.' },
  { file: 'kantor-bento-mie', segment: 'kantor', title: 'Bento Ayam Kecap', caption: 'Ayam kecap, mie goreng, telur puyuh dan capcay — lengkap gizi, praktis disantap di meja kerja.' },
  { file: 'kantor-nasi-box-tumis', segment: 'kantor', title: 'Nasi Box Ayam Serundeng', caption: 'Ayam goreng serundeng renyah, acar wortel dan urap — sederhana, tapi selalu habis tak bersisa.' },
  { file: 'kantor-hampers-rantang', segment: 'kantor', title: 'Rantang Bambu Spesial', caption: 'Rantang bambu cantik berisi nasi kuning, lauk lengkap dan puding pelangi. Hadiah makan siang yang berkesan.' },
  { file: 'kantor-hampers-rantang-2', segment: 'kantor', title: 'Rantang Dua Susun', caption: 'Dua tingkat kebahagiaan: perkedel, ayam, sambal goreng dan nasi kuning dalam rantang bambu.' },
  { file: 'kantor-snack-box', segment: 'kantor', title: 'Snack Box Rapat', caption: 'Roti, kue manis dan air mineral dalam kotak kraft — teman setia rapat pagi dan coffee break.' },
  { file: 'kantor-coffee-break-pastry', segment: 'kantor', title: 'Coffee Break Pastry', caption: 'Pastry, croissant dan pie udang tersaji di meja — coffee break yang bikin peserta betah sampai sesi terakhir.' },
  { file: 'kantor-coffee-break-donat', segment: 'kantor', title: 'Coffee Break Donat & Pastel', caption: 'Donat aneka topping dan pastel isi — warna-warni yang langsung menaikkan mood ruang meeting.' },
  { file: 'kantor-coffee-break-brownies', segment: 'kantor', title: 'Coffee Break Manis-Gurih', caption: 'Sushi roll, brownies dan samosa dalam satu meja — perpaduan manis dan gurih untuk jeda rapat.' },
  { file: 'kantor-coffee-break-risol', segment: 'kantor', title: 'Coffee Break Risol & Lemper', caption: 'Risol mayo, lemper dan kue tradisional — jajanan pasar yang selalu jadi rebutan.' },

  // ——— Prasmanan & Tumpeng ———
  { file: 'prasmanan-meja-lengkap', segment: 'prasmanan', title: 'Prasmanan Lengkap', caption: 'Deretan chafing dish berisi nasi, sup hangat, lauk dan sambal — tamu tinggal ambil, Bunda yang urus semuanya.' },
  { file: 'prasmanan-meja-kue', segment: 'prasmanan', title: 'Meja Dessert & Kue', caption: 'Eclair, kue sus, pudding dan permen tersusun di stand cantik — penutup manis setelah santap prasmanan.' },
  { file: 'prasmanan-lauk', segment: 'prasmanan', title: 'Lauk Prasmanan Melimpah', caption: 'Ayam goreng bumbu, perkedel, kerupuk dan aneka lauk dalam porsi besar — tidak akan ada tamu yang pulang lapar.' },
  { file: 'prasmanan-chafing-dish', segment: 'prasmanan', title: 'Prasmanan Chafing Dish', caption: 'Hidangan tetap hangat dari awal sampai akhir acara berkat chafing dish dan penataan meja yang rapi.' },
  { file: 'prasmanan-rujak-gado', segment: 'prasmanan', title: 'Gubukan Rujak & Gado-Gado', caption: 'Rujak buah, gado-gado dan sambal kacang dalam bakul bambu — sentuhan tradisional yang disukai semua umur.' },
  { file: 'prasmanan-gado-gado', segment: 'prasmanan', title: 'Gado-Gado Sayur Segar', caption: 'Sayur rebus segar, telur, kentang dan kerupuk, disiram bumbu kacang kental racikan Bunda.' },
  { file: 'prasmanan-jajanan', segment: 'prasmanan', title: 'Meja Jajanan Pasar', caption: 'Pastel, kue lumpur, lemper dan risol — jajanan pasar yang menghangatkan suasana kumpul keluarga.' },
  { file: 'prasmanan-sup', segment: 'prasmanan', title: 'Sup Hangat & Nasi Pulen', caption: 'Sup ayam bening yang hangat dan nasi putih pulen di chafing dish — comfort food untuk setiap acara.' },
  { file: 'prasmanan-udang-saus', segment: 'prasmanan', title: 'Udang Saus Mentega', caption: 'Udang besar berbalut saus mentega dan daun bawang — menu bintang di meja prasmanan.' },
  { file: 'prasmanan-udang-goreng', segment: 'prasmanan', title: 'Udang Goreng Tepung', caption: 'Udang goreng tepung renyah keemasan, digoreng sesaat sebelum diantar supaya tetap kriuk.' },
  { file: 'prasmanan-telur-balado', segment: 'prasmanan', title: 'Telur Balado', caption: 'Telur rebus dalam balado merah pedas manis — lauk sederhana yang selalu dicari.' },
  { file: 'tumpeng-nasi-bakar', segment: 'prasmanan', title: 'Tumpeng Nasi Hias', caption: 'Nasi hias mawar tomat, sambal goreng, tempe kering dan ukiran sayur — mahakarya untuk syukuran istimewa.' },
  { file: 'tumpeng-nasi-liwet', segment: 'prasmanan', title: 'Tumpeng Bakul Bambu', caption: 'Nasi dalam bakul bambu dikelilingi lauk berlimpah dan bunga ukir wortel serta timun.' },
  { file: 'tumpeng-platter', segment: 'prasmanan', title: 'Platter Nusantara', caption: 'Ayam bakar, sate, tempe, sosis dan perkedel tersusun melingkar — satu nampan, seribu cerita.' },
  { file: 'tumpeng-platter-2', segment: 'prasmanan', title: 'Nampan Syukuran', caption: 'Dua bakul nasi hias dengan aneka lauk melingkar — tampil megah di tengah meja acara.' },
  { file: 'tumpeng-kuning-mini', segment: 'prasmanan', title: 'Tumpeng Kuning Mini', caption: 'Nasi kuning kerucut dengan ayam goreng tepung, mie dan bunga wortel — pas untuk ulang tahun kecil.' },
  { file: 'tumpeng-kuning-besar', segment: 'prasmanan', title: 'Tumpeng Kuning Tumpuk', caption: 'Tumpeng bertingkat dengan telur suwir, kentang, mie dan ayam — simbol syukur yang selalu jadi pusat perhatian.' },
  { file: 'tumpeng-urap', segment: 'prasmanan', title: 'Nampan Urap & Lauk', caption: 'Urap sayur dalam bakul, ayam bakar, sambal goreng dan timun ukir di atas daun pisang.' },
  { file: 'tumpeng-nasi-uduk-mini', segment: 'prasmanan', title: 'Nasi Uduk Mini', caption: 'Porsi individu nasi uduk berhias, siap disajikan untuk tamu tanpa repot membagi.' },

  // ——— Dessert ———
  { file: 'dessert-puding-mawar-mangga', segment: 'dessert', title: 'Puding Mawar Mangga', caption: 'Mawar dari irisan mangga segar mekar di atas puding susu, dikelilingi kelengkeng dan anggur. Terlalu cantik untuk dipotong.' },
  { file: 'dessert-puding-ukir-kiwi', segment: 'dessert', title: 'Puding Ukir Kiwi & Mangga', caption: 'Mawar mangga, bunga kelengkeng dan lingkaran kiwi di atas puding coklat — dessert yang selalu bikin tamu terpana.' },
  { file: 'dessert-puding-anggur', segment: 'dessert', title: 'Puding Bunga Anggur', caption: 'Anggur merah, kelengkeng dan mawar kiwi tersusun seperti kelopak — warna-warni alami tanpa pewarna.' },
  { file: 'dessert-puding-susu-kiwi', segment: 'dessert', title: 'Puding Susu Taman Buah', caption: 'Puding susu lembut dengan mahkota kiwi, stroberi dan kelengkeng. Segar, ringan, dan manisnya pas.' },
  { file: 'dessert-puding-pita', segment: 'dessert', title: 'Puding Hantaran Berpita', caption: 'Dibalut pita merah dan hiasan buah segar — hadiah manis untuk lamaran, ulang tahun, atau ucapan terima kasih.' },
  { file: 'dessert-puding-kelengkeng', segment: 'dessert', title: 'Puding Mahkota Kelengkeng', caption: 'Bundt puding dengan cincin kelengkeng putih dan bunga stroberi di tengah — seperti mahkota kerajaan buah.' },
  { file: 'dessert-pie-buah-stroberi', segment: 'dessert', title: 'Pie Buah Stroberi', caption: 'Pie renyah penuh vla, stroberi segar, kelengkeng dan jeruk dengan ceri hijau di tengahnya.' },
  { file: 'dessert-pie-buah-mawar', segment: 'dessert', title: 'Pie Buah Mawar', caption: 'Kulit pie butter yang renyah, diisi vla lembut dan mawar mangga, stroberi serta anggur hijau.' },
  { file: 'dessert-puding-susu-ceri', segment: 'dessert', title: 'Puding Susu Ceri', caption: 'Puding susu lembut bertabur kiwi, jeruk, kelengkeng dan ceri merah sebagai mahkotanya.' },
  { file: 'dessert-puding-mawar-kiwi', segment: 'dessert', title: 'Puding Mawar Kiwi', caption: 'Mawar dari kulit kiwi, bunga jelly dan stroberi — detail ukiran tangan yang jadi ciri khas Bunda.' },
  { file: 'dessert-puding-ulang-tahun', segment: 'dessert', title: 'Puding Ulang Tahun', caption: 'Alternatif kue ulang tahun yang segar: puding susu, buah segar dan topper “Happy Birthday”. Bisa tulis nama!' },
  { file: 'dessert-puding-sunflower', segment: 'dessert', title: 'Puding Bunga Matahari', caption: 'Kelopak puding mangga mekar sempurna — ceria, unik, dan selalu jadi pusat foto di meja acara.' },
  { file: 'dessert-puding-bunga-matahari', segment: 'dessert', title: 'Paket Puding Sunflower', caption: 'Puding bunga matahari coklat-mangga lengkap dengan vla botol dan puding cup buah dalam box.' },
  { file: 'dessert-pie-buah-box', segment: 'dessert', title: 'Pie Buah Box Isi 9', caption: 'Sembilan pie buah dengan hiasan berbeda dalam satu box — stroberi, kiwi, jeruk dan apel ukir. Hantaran yang pasti dipuji.' },
  { file: 'dessert-puding-loyang', segment: 'dessert', title: 'Puding Loyang Buah', caption: 'Puding susu satu loyang penuh kiwi, stroberi, jeruk dan kelengkeng — pas untuk arisan dan kumpul keluarga.' },
  { file: 'dessert-puding-oreo', segment: 'dessert', title: 'Puding Susu Oreo', caption: 'Puding susu dengan potongan oreo dan hiasan stroberi-jeruk, ditemani vla botol yang creamy.' },
  { file: 'dessert-puding-jelly-buah', segment: 'dessert', title: 'Jelly Buah Segar', caption: 'Jelly bening berisi mangga, stroberi dan biji selasih — segar disajikan dingin di siang hari.' },
  { file: 'dessert-puding-lebaran', segment: 'dessert', title: 'Puding Spesial Lebaran', caption: 'Edisi hari raya dengan topper ucapan “Selamat Idul Fitri” dan lingkaran buah warna-warni.' },
  { file: 'dessert-pie-buah-jeruk', segment: 'dessert', title: 'Pie Buah Jumbo', caption: 'Pie jumbo bergelombang dengan susunan jeruk dan stroberi melingkar — satu loyang untuk ramai-ramai.' },
  { file: 'dessert-pie-buah-hampers', segment: 'dessert', title: 'Pie Buah Mini Box', caption: 'Puluhan pie buah mini dalam box — siap jadi suguhan, oleh-oleh, atau hampers hari raya.' },
  { file: 'dessert-pie-buah-mini', segment: 'dessert', title: 'Pie Buah Ukir', caption: 'Pie mini dengan ukiran apel, jeruk dan anggur yang detail — kecil ukurannya, besar kesannya.' },
  { file: 'dessert-pie-buah-close', segment: 'dessert', title: 'Pie Buah Fresh', caption: 'Lapisan vla, irisan apel merah dan stroberi segar di atas kulit pie butter yang rapuh.' },
  { file: 'dessert-brownies-almond', segment: 'dessert', title: 'Brownies Almond & Keju', caption: 'Brownies fudgy dengan taburan almond, keju dan choco chip — teman ngopi paling setia.' },
  { file: 'dessert-brownies', segment: 'dessert', title: 'Brownies Potong', caption: 'Brownies coklat legit dipotong rapi, siap disajikan di meja prasmanan atau snack box.' },
  { file: 'dessert-pie-coklat', segment: 'dessert', title: 'Pie Brownies', caption: 'Kulit pie renyah berisi brownies coklat dengan topping almond — dua favorit dalam satu gigitan.' },
  { file: 'dessert-kue-pelangi', segment: 'dessert', title: 'Kue Lapis Pelangi', caption: 'Kue lapis warna-warni yang kenyal dan legit — jajanan klasik yang membawa nostalgia.' },
]

export type Segment = {
  id: SegmentId
  nav: string
  eyebrow: string
  title: string
  lead: string
  cover: string
  highlights: string[]
  packages: { name: string; desc: string }[]
  occasions: string[]
  cta: string
}

export const segments: Segment[] = [
  {
    id: 'kantor',
    nav: 'Catering Kantor',
    eyebrow: 'Catering Kantor',
    title: 'Makan siang kantor yang ditunggu-tunggu.',
    lead: 'Dari rapat pagi sampai lembur malam, Bunda siapkan nasi box, bento, dan coffee break yang rapi, higienis, dan tepat waktu. Satu kontak untuk semua kebutuhan konsumsi kantor Anda.',
    cover: 'kantor-nasi-box-ayam-bakar',
    highlights: ['kantor-bento-premium', 'kantor-nasi-box-ayam-bakar-sambal', 'kantor-bento-udang-galah', 'kantor-hampers-rantang', 'kantor-coffee-break-pastry', 'kantor-bento-ayam-goreng'],
    packages: [
      { name: 'Nasi Box', desc: 'Nasi + 3–4 lauk, sayur, sambal & kerupuk dalam kotak mika atau kraft.' },
      { name: 'Bento Premium', desc: 'Kotak bersekat dengan lauk lengkap, dessert & buah untuk tamu VIP.' },
      { name: 'Coffee Break', desc: 'Pastry, jajanan pasar & kue manis untuk jeda meeting dan seminar.' },
      { name: 'Snack Box & Rantang', desc: 'Snack box rapat dan rantang bambu untuk hadiah atau jamuan khusus.' },
    ],
    occasions: ['Rapat & meeting', 'Training & seminar', 'Makan siang harian', 'Ulang tahun kantor', 'Jamuan klien'],
    cta: 'Pesan Catering Kantor',
  },
  {
    id: 'prasmanan',
    nav: 'Prasmanan',
    eyebrow: 'Prasmanan & Tumpeng',
    title: 'Pesta lancar, tamu kenyang, tuan rumah tenang.',
    lead: 'Prasmanan lengkap dengan chafing dish, gubukan, hingga tumpeng hias yang megah. Kami bantu siapkan hidangan untuk syukuran, pengajian, arisan, sampai pernikahan.',
    cover: 'prasmanan-meja-lengkap',
    highlights: ['tumpeng-nasi-bakar', 'prasmanan-chafing-dish', 'tumpeng-kuning-besar', 'prasmanan-rujak-gado', 'tumpeng-platter', 'prasmanan-meja-kue'],
    packages: [
      { name: 'Prasmanan', desc: 'Nasi, sup, 3–5 lauk, sayur, sambal & kerupuk dengan chafing dish.' },
      { name: 'Tumpeng & Nasi Hias', desc: 'Tumpeng kuning, nasi hias dan nampan lauk dengan ukiran sayur.' },
      { name: 'Gubukan', desc: 'Rujak, gado-gado, jajanan pasar dan pojok dessert sebagai pelengkap.' },
      { name: 'Lauk Satuan', desc: 'Udang saus mentega, ayam bakar, telur balado & lainnya per loyang.' },
    ],
    occasions: ['Syukuran & selamatan', 'Pengajian', 'Arisan keluarga', 'Pernikahan & lamaran', 'Ulang tahun'],
    cta: 'Pesan Prasmanan',
  },
  {
    id: 'dessert',
    nav: 'Dessert',
    eyebrow: 'Dessert & Puding',
    title: 'Puding ukir buah yang terlalu cantik untuk dipotong.',
    lead: 'Signature Bunda sejak awal: puding susu & coklat berhias buah segar yang diukir satu per satu dengan tangan. Juga pie buah, brownies, dan kue untuk hantaran maupun suguhan.',
    cover: 'dessert-puding-mawar-mangga',
    highlights: ['dessert-puding-ukir-kiwi', 'dessert-puding-anggur', 'dessert-puding-sunflower', 'dessert-pie-buah-stroberi', 'dessert-puding-pita', 'dessert-pie-buah-hampers'],
    packages: [
      { name: 'Puding Ukir Buah', desc: 'Puding susu/coklat bulat dengan ukiran buah segar & vla botol.' },
      { name: 'Puding Ulang Tahun', desc: 'Custom tulisan nama, angka usia & topper — pengganti kue tart.' },
      { name: 'Pie Buah', desc: 'Pie jumbo atau mini dalam box, cocok untuk suguhan & hampers.' },
      { name: 'Brownies & Kue', desc: 'Brownies almond, pie brownies, kue lapis dan jajanan manis.' },
    ],
    occasions: ['Ulang tahun', 'Hantaran & lamaran', 'Hampers hari raya', 'Arisan', 'Pelengkap prasmanan'],
    cta: 'Pesan Dessert',
  },
]

export const photoByFile = (file: string) => photos.find((p) => p.file === file)!

export const occasions = [
  'Nasi Box Kantor',
  'Bento Premium',
  'Coffee Break',
  'Prasmanan',
  'Tumpeng Hias',
  'Puding Ukir Buah',
  'Pie Buah',
  'Syukuran',
  'Pengajian',
  'Ulang Tahun',
]

export const orderMenus: Record<SegmentId, string[]> = {
  kantor: ['Nasi Box', 'Bento Premium', 'Coffee Break', 'Snack Box', 'Rantang Bambu'],
  prasmanan: ['Prasmanan', 'Tumpeng / Nasi Hias', 'Gubukan', 'Lauk Satuan'],
  dessert: ['Puding Ukir Buah', 'Puding Ulang Tahun', 'Pie Buah', 'Brownies & Kue'],
}

export const faqs = [
  {
    q: 'Bagaimana cara memesan di Catering Bunda Mia?',
    a: 'Isi formulir pemesanan di halaman ini atau langsung chat WhatsApp ke 0838-5645-1974. Sebutkan jenis layanan (kantor, prasmanan, atau dessert), jumlah porsi, tanggal dan alamat pengiriman — Bunda akan membalas dengan pilihan menu dan harga.',
  },
  {
    q: 'Apakah bisa langganan catering kantor harian?',
    a: 'Bisa. Kami melayani pesanan nasi box dan bento untuk makan siang harian maupun acara kantor seperti rapat, training dan seminar. Menu bisa dirotasi supaya tidak bosan.',
  },
  {
    q: 'Berapa minimal pemesanan prasmanan?',
    a: 'Prasmanan dan tumpeng dapat disesuaikan dengan jumlah tamu Anda. Silakan konsultasikan jumlah undangan via WhatsApp, Bunda akan bantu menghitung porsi dan menu yang pas.',
  },
  {
    q: 'Berapa hari sebelumnya saya harus memesan?',
    a: 'Untuk puding dan pesanan kecil sebaiknya 1–2 hari sebelumnya. Untuk nasi box dalam jumlah banyak, prasmanan, atau tumpeng, pesan minimal 3 hari sebelumnya agar bahan bisa disiapkan segar.',
  },
  {
    q: 'Apakah puding ulang tahun bisa ditulis nama?',
    a: 'Bisa. Puding ulang tahun dapat ditulis nama, angka usia, dan diberi topper “Happy Birthday” serta hiasan ukiran buah segar.',
  },
  {
    q: 'Area mana saja yang dilayani?',
    a: 'Dapur kami berada di Park Royal Regency Q2-27, Buduran, Sidoarjo. Kami melayani Sidoarjo dan sekitarnya — untuk area lain silakan tanyakan via WhatsApp.',
  },
]
