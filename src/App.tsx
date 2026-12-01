import { createContext, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowRight,
  Briefcase,
  CakeSlice,
  CalendarDays,
  Check,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  Sparkles,
  Star,
  Truck,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { Instagram } from './Instagram'
import {
  business,
  faqs,
  img,
  mapsEmbed,
  mapsLink,
  occasions,
  orderMenus,
  photoByFile,
  photos,
  segments,
  waLink,
  type Photo,
  type Segment,
  type SegmentId,
} from './data'

const years = new Date().getFullYear() - business.since
const segIcon: Record<SegmentId, ReactNode> = {
  kantor: <Briefcase />,
  prasmanan: <UtensilsCrossed />,
  dessert: <CakeSlice />,
}

/* ---------- Lightbox (global) ---------- */
type LightboxState = { list: Photo[]; index: number } | null
const LightboxCtx = createContext<(list: Photo[], index: number) => void>(() => {})

function Lightbox({ state, setState }: { state: LightboxState; setState: (s: LightboxState) => void }) {
  useEffect(() => {
    if (!state) return
    const move = (d: number) => setState({ ...state, index: (state.index + d + state.list.length) % state.list.length })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setState(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [state, setState])

  if (!state) return null
  const p = state.list[state.index]
  const seg = segments.find((s) => s.id === p.segment)!
  const move = (d: number) => setState({ ...state, index: (state.index + d + state.list.length) % state.list.length })
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.title} onClick={() => setState(null)}>
      <button className="lightbox__close" aria-label="Tutup" onClick={() => setState(null)}>
        <X />
      </button>
      <button className="lightbox__nav lightbox__nav--prev" aria-label="Sebelumnya" onClick={(e) => (e.stopPropagation(), move(-1))}>
        <ChevronLeft />
      </button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={img(p.file)} alt={p.title} />
        <figcaption>
          <span className="lightbox__tag">{seg.eyebrow}</span>
          <strong>{p.title}</strong>
          <p>{p.caption}</p>
          <a
            className="btn btn--primary btn--sm"
            href={waLink(`Halo Bunda Mia, saya tertarik dengan "${p.title}" (${seg.eyebrow}). Boleh minta info harga?`)}
            target="_blank"
            rel="noopener"
          >
            <MessageCircle size={16} /> Pesan menu ini
          </a>
        </figcaption>
      </figure>
      <button className="lightbox__nav lightbox__nav--next" aria-label="Berikutnya" onClick={(e) => (e.stopPropagation(), move(1))}>
        <ChevronRight />
      </button>
    </div>
  )
}

function useReveal(dep?: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

const navLinks = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#kantor', label: 'Kantor' },
  { href: '#prasmanan', label: 'Prasmanan' },
  { href: '#dessert', label: 'Dessert' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#kontak', label: 'Kontak' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#beranda" className="nav__brand" aria-label="Catering Bunda Mia - Beranda">
          <img src="/images/ig/logo.jpg" alt="Logo Catering Bunda" width={44} height={44} />
          <span>
            <strong>Bunda Mia</strong>
            <small>Catering &amp; Bake</small>
          </span>
        </a>
        <nav aria-label="Navigasi utama" className={`nav__links ${open ? 'is-open' : ''}`}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--primary btn--sm nav__cta" href="#pesan" onClick={() => setOpen(false)}>
            <MessageCircle size={16} /> Pesan
          </a>
        </nav>
        <button
          className="nav__toggle"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <MenuIcon />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="beranda" className="hero">
      <div className="hero__blob hero__blob--1" aria-hidden />
      <div className="hero__blob hero__blob--2" aria-hidden />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">
            <Sparkles size={16} /> Catering rumahan Sidoarjo · Sejak {business.since}
          </p>
          <h1>
            Makan enak,
            <br />
            <em>makan sehat.</em>
          </h1>
          <p className="hero__lead">
            Nasi box & bento untuk kantor, prasmanan dan tumpeng untuk syukuran, hingga puding ukir buah yang jadi
            bintang di setiap meja. Semua dimasak segar oleh tangan Bunda Mia.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#pesan">
              Pesan Sekarang <ArrowRight size={18} />
            </a>
            <a className="btn btn--ghost btn--lg" href="#layanan">
              Lihat Layanan
            </a>
          </div>
          <ul className="hero__trust">
            <li>
              <strong>{years}+</strong>
              <span>tahun melayani</span>
            </li>
            <li>
              <strong>{business.posts}</strong>
              <span>karya di Instagram</span>
            </li>
            <li>
              <strong>100%</strong>
              <span>homemade &amp; fresh</span>
            </li>
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__plate">
            <img
              src={img('dessert-puding-ukir-kiwi')}
              alt="Puding ukir buah mangga, kiwi dan kelengkeng karya Catering Bunda Mia"
              width={1000}
              height={1000}
              fetchPriority="high"
            />
          </div>
          <a href="#kantor" className="hero__card hero__card--top">
            <img src={img('kantor-nasi-box-ayam-bakar', true)} alt="" width={56} height={56} />
            <div>
              <strong>Nasi Box Kantor</strong>
              <span>Rapi &amp; tepat waktu</span>
            </div>
          </a>
          <a href="#prasmanan" className="hero__card hero__card--mid">
            <img src={img('tumpeng-kuning-mini', true)} alt="" width={56} height={56} />
            <div>
              <strong>Tumpeng &amp; Prasmanan</strong>
              <span>Untuk syukuran</span>
            </div>
          </a>
          <div className="hero__card hero__card--bottom">
            <div className="stars" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span>Buah diukir tangan, satu per satu</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...occasions, ...occasions]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {items.map((o, i) => (
          <span key={i}>
            {o} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="layanan" className="section services">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Layanan Kami</p>
          <h2>Satu dapur, tiga cara memanjakan tamu Anda</h2>
          <p>Pilih layanan sesuai acara Anda. Semua menu bisa disesuaikan jumlah, selera, dan anggaran.</p>
        </div>
        <div className="services__grid">
          {segments.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className="service" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <img src={img(s.cover)} alt={photoByFile(s.cover).title} loading="lazy" width={1000} height={1000} />
              <div className="service__body">
                <span className="service__icon">{segIcon[s.id]}</span>
                <h3>{s.eyebrow}</h3>
                <p>{s.packages.map((p) => p.name).join(' · ')}</p>
                <span className="service__cta">
                  Lihat menu <ArrowRight size={16} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function SegmentSection({ seg, flip }: { seg: Segment; flip: boolean }) {
  const open = useContext(LightboxCtx)
  const list = seg.highlights.map(photoByFile)
  const count = photos.filter((p) => p.segment === seg.id).length
  return (
    <section id={seg.id} className={`section segment segment--${seg.id} ${flip ? 'segment--flip' : ''}`}>
      <div className="container segment__grid">
        <div className="segment__copy" data-reveal>
          <p className="eyebrow">
            {segIcon[seg.id]} {seg.eyebrow}
          </p>
          <h2>{seg.title}</h2>
          <p className="segment__lead">{seg.lead}</p>
          <ul className="packages">
            {seg.packages.map((p) => (
              <li key={p.name}>
                <Check size={18} />
                <div>
                  <strong>{p.name}</strong>
                  <span>{p.desc}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="segment__for">Cocok untuk</p>
          <ul className="chips">
            {seg.occasions.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <div className="segment__actions">
            <a
              className="btn btn--primary"
              href={waLink(`Halo Bunda Mia, saya ingin pesan ${seg.eyebrow}. Boleh minta daftar menu & harganya?`)}
              target="_blank"
              rel="noopener"
            >
              <MessageCircle size={18} /> {seg.cta}
            </a>
            <a className="btn btn--link" href="#galeri" data-filter={seg.id}>
              Lihat {count} foto <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="mosaic">
          {list.map((p, i) => (
            <button
              key={p.file}
              className={`mosaic__item mosaic__item--${i}`}
              onClick={() => open(list, i)}
              data-reveal
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img src={img(p.file, i !== 0)} alt={p.title} loading="lazy" />
              <span className="mosaic__cap">
                <strong>{p.title}</strong>
                <small>{p.caption}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const values = [
    { icon: <Leaf />, title: 'Bahan segar', text: 'Sayur, buah, dan lauk dipilih setiap pagi.' },
    { icon: <ChefHat />, title: 'Resep rumahan', text: 'Cita rasa masakan ibu yang bikin kangen.' },
    { icon: <Heart />, title: 'Dibuat dengan hati', text: 'Setiap ukiran buah dikerjakan dengan tangan.' },
    { icon: <Truck />, title: 'Tepat waktu', text: 'Diantar rapi sesuai jadwal acara Anda.' },
  ]
  return (
    <section id="tentang" className="section about">
      <div className="container about__grid">
        <div className="about__media" data-reveal>
          <img
            src={img('tumpeng-nasi-bakar')}
            alt="Tumpeng nasi hias dengan ukiran sayur karya Catering Bunda Mia"
            width={1000}
            height={1000}
            loading="lazy"
          />
          <div className="about__badge">
            <span>Sejak</span>
            <strong>{business.since}</strong>
          </div>
        </div>
        <div className="about__copy" data-reveal>
          <p className="eyebrow">Tentang Kami</p>
          <h2>Dari dapur rumahan di Buduran, dipercaya sejak {business.since}.</h2>
          <p>
            <strong>Catering Bunda Mia</strong> (Bunda Catering &amp; Bake) adalah usaha catering milik {business.owner}{' '}
            di Park Royal Regency, Buduran, Sidoarjo. Motto kami sederhana — <em>“makan enak, makan sehat”</em> — dan
            itulah yang kami pegang di setiap kotak nasi, setiap meja prasmanan, dan setiap ukiran buah.
          </p>
          <p>
            Lebih dari {business.posts} karya sudah kami bagikan di Instagram: dari ratusan nasi box untuk kantor,
            tumpeng megah untuk syukuran, hingga puding ulang tahun yang membuat si kecil tersenyum.
          </p>
          <ul className="values">
            {values.map((v) => (
              <li key={v.title}>
                <span className="values__icon">{v.icon}</span>
                <div>
                  <strong>{v.title}</strong>
                  <p>{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

type Filter = 'semua' | SegmentId
function Gallery() {
  const open = useContext(LightboxCtx)
  const [filter, setFilter] = useState<Filter>('semua')
  const [limit, setLimit] = useState(12)
  const list = useMemo(() => (filter === 'semua' ? photos : photos.filter((p) => p.segment === filter)), [filter])
  useReveal(`${filter}-${limit}`)

  // tombol "Lihat N foto" di tiap segmen langsung memfilter galeri
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-filter]')
      if (a) {
        setFilter(a.dataset.filter as Filter)
        setLimit(12)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const tabs: { id: Filter; label: string }[] = [
    { id: 'semua', label: 'Semua' },
    ...segments.map((s) => ({ id: s.id, label: s.nav })),
  ]

  return (
    <section id="galeri" className="section gallery">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Galeri</p>
          <h2>Langsung dari dapur Bunda</h2>
          <p>
            Foto asli pesanan pelanggan, dipilih dari{' '}
            <a href={business.instagram} target="_blank" rel="noopener">
              {business.instagramHandle}
            </a>
            . Klik foto untuk melihat ceritanya.
          </p>
        </div>
        <div className="tabs" role="tablist" aria-label="Filter galeri">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={filter === t.id}
              className={filter === t.id ? 'is-active' : ''}
              onClick={() => (setFilter(t.id), setLimit(12))}
            >
              {t.label}
              <span>{t.id === 'semua' ? photos.length : photos.filter((p) => p.segment === t.id).length}</span>
            </button>
          ))}
        </div>
        <div className="gallery__grid">
          {list.slice(0, limit).map((p, i) => (
            <button key={p.file} className="gallery__item" onClick={() => open(list, i)} aria-label={`Lihat: ${p.title}`}>
              <img src={img(p.file, true)} alt={p.title} loading="lazy" width={500} height={500} />
              <span className="gallery__cap">{p.title}</span>
            </button>
          ))}
        </div>
        <div className="gallery__more">
          {limit < list.length && (
            <button className="btn btn--primary" onClick={() => setLimit((l) => l + 12)}>
              Tampilkan lebih banyak ({list.length - limit})
            </button>
          )}
          <a className="btn btn--ghost" href={business.instagram} target="_blank" rel="noopener">
            <Instagram size={18} /> Ikuti di Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  const steps = [
    { icon: <MessageCircle />, title: 'Ceritakan acaranya', text: 'Isi formulir atau chat WhatsApp: jenis acara, jumlah tamu, dan tanggal.' },
    { icon: <CalendarDays />, title: 'Pilih menu & jadwal', text: 'Bunda kirimkan pilihan menu dan harga yang sesuai anggaran.' },
    { icon: <Truck />, title: 'Tinggal menikmati', text: 'Pesanan dimasak segar, dikemas rapi, dan diantar tepat waktu.' },
  ]
  return (
    <section className="section steps">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Cara Pesan</p>
          <h2>Pesan semudah 1–2–3</h2>
        </div>
        <ol className="steps__list">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="steps__num">{i + 1}</span>
              <span className="steps__icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function OrderForm() {
  const [form, setForm] = useState({
    nama: '',
    layanan: 'kantor' as SegmentId,
    menu: orderMenus.kantor[0],
    jumlah: '',
    tanggal: '',
    alamat: '',
    catatan: '',
  })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))
  const setLayanan = (e: { target: { value: string } }) => {
    const layanan = e.target.value as SegmentId
    setForm((f) => ({ ...f, layanan, menu: orderMenus[layanan][0] }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const seg = segments.find((s) => s.id === form.layanan)!
    const lines = [
      'Halo Bunda Mia, saya ingin memesan:',
      '',
      `• Nama: ${form.nama}`,
      `• Layanan: ${seg.eyebrow}`,
      `• Menu: ${form.menu}`,
      `• Jumlah: ${form.jumlah}`,
      `• Tanggal acara: ${form.tanggal}`,
      ...(form.alamat ? [`• Alamat kirim: ${form.alamat}`] : []),
      ...(form.catatan ? [`• Catatan: ${form.catatan}`] : []),
      '',
      'Mohon info menu, harga & ketersediaannya ya. Terima kasih 🙏',
    ]
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="pesan" className="section order">
      <div className="container order__grid">
        <div className="order__copy" data-reveal>
          <p className="eyebrow eyebrow--light">Formulir Pemesanan</p>
          <h2>Ada acara sebentar lagi? Biar Bunda yang siapkan.</h2>
          <p>
            Isi detail pesanan Anda, lalu tekan kirim — pesan otomatis terbuka di WhatsApp Bunda Mia. Tanpa daftar,
            tanpa biaya tambahan.
          </p>
          <ul className="order__perks">
            <li>
              <Clock size={18} /> Respon cepat di jam kerja
            </li>
            <li>
              <ChefHat size={18} /> Menu bisa request &amp; custom
            </li>
            <li>
              <Truck size={18} /> Antar area Sidoarjo &amp; sekitarnya
            </li>
          </ul>
        </div>
        <form className="order__form" onSubmit={submit} data-reveal>
          <label>
            Nama lengkap
            <input required value={form.nama} onChange={set('nama')} placeholder="cth. Ibu Rina / PT Maju Jaya" autoComplete="name" />
          </label>
          <div className="order__row">
            <label>
              Layanan
              <select value={form.layanan} onChange={setLayanan}>
                {segments.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.eyebrow}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Menu
              <select value={form.menu} onChange={set('menu')}>
                {orderMenus[form.layanan].map((m) => (
                  <option key={m}>{m}</option>
                ))}
                <option>Lainnya / Custom</option>
              </select>
            </label>
          </div>
          <div className="order__row">
            <label>
              Jumlah
              <input required value={form.jumlah} onChange={set('jumlah')} placeholder="cth. 100 box / 2 loyang" />
            </label>
            <label>
              Tanggal acara
              <input required type="date" value={form.tanggal} onChange={set('tanggal')} />
            </label>
          </div>
          <label>
            Alamat pengiriman
            <input value={form.alamat} onChange={set('alamat')} placeholder="cth. Gedung A lt. 3, Sidoarjo" />
          </label>
          <label>
            Catatan
            <textarea rows={3} value={form.catatan} onChange={set('catatan')} placeholder="cth. jam antar 11.30, tanpa pedas, tulisan puding: Happy Birthday Evi" />
          </label>
          <button className="btn btn--primary btn--lg btn--block" type="submit">
            <MessageCircle size={18} /> Kirim via WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div className="section__head section__head--left" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2>Pertanyaan yang sering ditanyakan</h2>
          <p>
            Masih ada yang ingin ditanyakan?{' '}
            <a href={waLink()} target="_blank" rel="noopener">
              Chat Bunda langsung
            </a>
            .
          </p>
        </div>
        <div className="faq__list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <Plus size={20} aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="kontak" className="section contact">
      <div className="container contact__grid">
        <div className="contact__info" data-reveal>
          <p className="eyebrow">Kontak</p>
          <h2>Mampir atau hubungi kami</h2>
          <ul>
            <li>
              <span>
                <MapPin />
              </span>
              <div>
                <strong>Alamat</strong>
                <p>{business.address}</p>
                <a className="contact__dir" href={mapsLink} target="_blank" rel="noopener">
                  <Navigation size={14} /> Petunjuk arah di Google Maps
                </a>
              </div>
            </li>
            <li>
              <span>
                <Phone />
              </span>
              <div>
                <strong>Telepon / WhatsApp</strong>
                <p>
                  <a href={`tel:+${business.phoneIntl}`}>{business.phoneDisplay}</a>
                </p>
              </div>
            </li>
            <li>
              <span>
                <Mail />
              </span>
              <div>
                <strong>Email</strong>
                <p>
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </p>
              </div>
            </li>
            <li>
              <span>
                <Instagram />
              </span>
              <div>
                <strong>Instagram</strong>
                <p>
                  <a href={business.instagram} target="_blank" rel="noopener">
                    {business.instagramHandle}
                  </a>
                </p>
              </div>
            </li>
          </ul>
        </div>
        <div className="contact__map" data-reveal>
          <iframe
            title="Peta lokasi Catering Bunda Mia di Park Royal Regency Q2-27, Buduran, Sidoarjo"
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/images/ig/logo.jpg" alt="Logo Catering Bunda" width={56} height={56} loading="lazy" />
          <div>
            <strong>Catering Bunda Mia</strong>
            <p>“{business.tagline}” · Sejak {business.since}</p>
          </div>
        </div>
        <nav aria-label="Navigasi footer" className="footer__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="footer__addr">{business.address}</p>
        <p className="footer__copy">
          © {new Date().getFullYear()} Catering Bunda Mia. Dibuat dengan <Heart size={12} fill="currentColor" />
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [lb, setLb] = useState<LightboxState>(null)
  useReveal()
  return (
    <LightboxCtx.Provider value={(list, index) => setLb({ list, index })}>
      <a href="#main" className="skip">
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        {segments.map((s, i) => (
          <SegmentSection key={s.id} seg={s} flip={i % 2 === 1} />
        ))}
        <About />
        <Gallery />
        <Steps />
        <OrderForm />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Chat WhatsApp Catering Bunda Mia">
        <MessageCircle size={26} />
        <span>Pesan sekarang</span>
      </a>
      <Lightbox state={lb} setState={setLb} />
    </LightboxCtx.Provider>
  )
}
