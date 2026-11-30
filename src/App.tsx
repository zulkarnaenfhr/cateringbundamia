import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  CalendarDays,
  ChefHat,
  Clock,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Plus,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react'
import { Instagram } from './Instagram'
import { business, faqs, gallery, menu, occasions, waLink } from './data'

const years = new Date().getFullYear() - business.since

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const navLinks = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#menu', label: 'Menu' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#pesan', label: 'Pesan' },
  { href: '#faq', label: 'FAQ' },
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
          <a className="btn btn--primary btn--sm nav__cta" href={waLink()} target="_blank" rel="noopener">
            <MessageCircle size={16} /> Chat WhatsApp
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
            <Sparkles size={16} /> Catering rumahan di Sidoarjo · Sejak {business.since}
          </p>
          <h1>
            Makan enak,
            <br />
            <em>makan sehat.</em>
          </h1>
          <p className="hero__lead">
            Nasi kotak, puding ukir buah, dan puding ulang tahun buatan tangan Bunda Mia — dimasak segar setiap hari
            untuk arisan, syukuran, acara kantor, hingga hari spesial keluarga Anda.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#pesan">
              Pesan Sekarang <ArrowRight size={18} />
            </a>
            <a className="btn btn--ghost btn--lg" href="#menu">
              Lihat Menu
            </a>
          </div>
          <ul className="hero__trust">
            <li>
              <strong>{years}+</strong>
              <span>tahun melayani</span>
            </li>
            <li>
              <strong>100%</strong>
              <span>homemade</span>
            </li>
            <li>
              <strong>Fresh</strong>
              <span>dimasak hari itu</span>
            </li>
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__plate">
            <img
              src="/images/ig/puding-ulang-tahun-atas.jpg"
              alt="Puding coklat ulang tahun dengan hiasan ukiran buah segar karya Catering Bunda Mia"
              width={640}
              height={640}
              fetchPriority="high"
            />
          </div>
          <div className="hero__card hero__card--top">
            <img src="/images/ig/puding-buah.jpg" alt="" width={56} height={56} />
            <div>
              <strong>Puding Ukir Buah</strong>
              <span>Signature Bunda</span>
            </div>
          </div>
          <div className="hero__card hero__card--bottom">
            <div className="stars" aria-label="Dibuat dengan sepenuh hati">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span>Dibuat dengan sepenuh hati</span>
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
            src="/images/ig/puding-display.jpg"
            alt="Puding ulang tahun di rumah produksi Catering Bunda Mia, Sidoarjo"
            width={361}
            height={640}
            loading="lazy"
          />
          <div className="about__badge">
            <span>Sejak</span>
            <strong>{business.since}</strong>
          </div>
        </div>
        <div className="about__copy" data-reveal>
          <p className="eyebrow">Tentang Kami</p>
          <h2>Dapur rumahan Bunda Mia, rasa yang sudah dipercaya sejak {business.since}.</h2>
          <p>
            <strong>Catering Bunda Mia</strong> (Bunda Catering &amp; Bake) adalah usaha catering rumahan milik{' '}
            {business.owner} di Park Royal Regency, Buduran, Sidoarjo. Berangkat dari motto sederhana —{' '}
            <em>“makan enak, makan sehat”</em> — kami menyajikan masakan dan puding yang dibuat sendiri, bersih, dan
            tanpa kompromi soal rasa.
          </p>
          <p>
            Dari nasi kotak untuk arisan hingga puding ukir buah untuk ulang tahun si kecil, setiap pesanan kami
            perlakukan seperti hidangan untuk keluarga sendiri.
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

function MenuSection() {
  return (
    <section id="menu" className="section menu">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Menu Andalan</p>
          <h2>Hidangan favorit pelanggan Bunda</h2>
          <p>Semua menu bisa dipesan satuan maupun dalam jumlah banyak. Harga menyesuaikan jumlah &amp; permintaan.</p>
        </div>
        <div className="menu__grid">
          {menu.map((m, i) => (
            <article key={m.id} className="dish" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="dish__img">
                {m.image && <img src={m.image} alt={m.alt} loading="lazy" width={480} height={480} />}
                <span className="dish__tag">{m.tag}</span>
              </div>
              <div className="dish__body">
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a
                  className="dish__cta"
                  href={waLink(`Halo Bunda Mia, saya ingin pesan ${m.title}. Boleh minta info harga & ketersediaan?`)}
                  target="_blank"
                  rel="noopener"
                >
                  Tanya harga <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a === null ? a : (a + 1) % gallery.length))
      if (e.key === 'ArrowLeft') setActive((a) => (a === null ? a : (a - 1 + gallery.length) % gallery.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="galeri" className="section gallery">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Galeri</p>
          <h2>Langsung dari dapur Bunda</h2>
          <p>
            Foto asli pesanan pelanggan dari Instagram{' '}
            <a href={business.instagram} target="_blank" rel="noopener">
              {business.instagramHandle}
            </a>
            .
          </p>
        </div>
        <div className="gallery__grid">
          {gallery.map((g, i) => (
            <button
              key={g.src + i}
              className={`gallery__item gallery__item--${i}`}
              onClick={() => setActive(i)}
              aria-label={`Perbesar foto: ${g.alt}`}
              data-reveal
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </div>
        <div className="gallery__more" data-reveal>
          <a className="btn btn--ghost" href={business.instagram} target="_blank" rel="noopener">
            <Instagram size={18} /> Lihat lebih banyak di Instagram
          </a>
        </div>
      </div>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Foto galeri" onClick={() => setActive(null)}>
          <button className="lightbox__close" aria-label="Tutup" onClick={() => setActive(null)}>
            <X />
          </button>
          <img src={gallery[active].src} alt={gallery[active].alt} onClick={(e) => e.stopPropagation()} />
          <p>{gallery[active].alt}</p>
        </div>
      )}
    </section>
  )
}

function Steps() {
  const steps = [
    { icon: <MessageCircle />, title: 'Hubungi Bunda', text: 'Isi formulir atau chat WhatsApp, ceritakan acara Anda.' },
    { icon: <CalendarDays />, title: 'Atur jadwal', text: 'Pilih menu, jumlah porsi, dan tanggal pengiriman.' },
    { icon: <Truck />, title: 'Siap dinikmati', text: 'Pesanan dimasak segar dan diantar tepat waktu.' },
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
    menu: menu[0].title,
    jumlah: '',
    tanggal: '',
    alamat: '',
    catatan: '',
  })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const lines = [
      'Halo Bunda Mia, saya ingin memesan:',
      '',
      `• Nama: ${form.nama}`,
      `• Menu: ${form.menu}`,
      `• Jumlah: ${form.jumlah}`,
      `• Tanggal acara: ${form.tanggal}`,
      ...(form.alamat ? [`• Alamat kirim: ${form.alamat}`] : []),
      ...(form.catatan ? [`• Catatan: ${form.catatan}`] : []),
      '',
      'Mohon info harga & ketersediaannya ya. Terima kasih 🙏',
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
            Isi detail pesanan Anda, lalu tekan tombol kirim — pesan otomatis terbuka di WhatsApp Bunda Mia. Tidak
            perlu daftar, tidak ada biaya tambahan.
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
            <input required value={form.nama} onChange={set('nama')} placeholder="cth. Ibu Rina" autoComplete="name" />
          </label>
          <div className="order__row">
            <label>
              Menu
              <select value={form.menu} onChange={set('menu')}>
                {menu.map((m) => (
                  <option key={m.id}>{m.title}</option>
                ))}
                <option>Lainnya / Custom</option>
              </select>
            </label>
            <label>
              Jumlah
              <input required value={form.jumlah} onChange={set('jumlah')} placeholder="cth. 50 kotak" />
            </label>
          </div>
          <label>
            Tanggal acara
            <input required type="date" value={form.tanggal} onChange={set('tanggal')} />
          </label>
          <label>
            Alamat pengiriman
            <input value={form.alamat} onChange={set('alamat')} placeholder="cth. Buduran, Sidoarjo" />
          </label>
          <label>
            Catatan
            <textarea
              rows={3}
              value={form.catatan}
              onChange={set('catatan')}
              placeholder="cth. tulisan di puding: Happy Birthday Evi"
            />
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
  const mapQuery = encodeURIComponent('Park Royal Regency, Buduran, Sidoarjo')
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
            title="Peta lokasi Catering Bunda Mia di Park Royal Regency, Buduran, Sidoarjo"
            src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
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
        <p className="footer__copy">
          © {new Date().getFullYear()} Catering Bunda Mia · Buduran, Sidoarjo. Dibuat dengan <Heart size={12} fill="currentColor" />
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#main" className="skip">
        Lewati ke konten
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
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
    </>
  )
}
