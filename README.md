# Catering Bunda Mia — Website

Website resmi **Catering Bunda Mia (Bunda Catering & Bake)**, Park Royal Regency, Buduran, Sidoarjo.
Data & foto diambil dari Instagram [@catering_bundamia](https://www.instagram.com/catering_bundamia/).

## Teknologi
- React 19 + TypeScript + Vite
- Prerender ke HTML statis saat build (SEO-friendly), lalu hydrate di browser
- SEO: meta tags, Open Graph/Twitter, JSON-LD (FoodEstablishment, WebSite, FAQPage), sitemap.xml, robots.txt
- Formulir pemesanan yang langsung membuka WhatsApp

## Menjalankan
```bash
npm install
npm run dev      # development
npm run build    # build + prerender ke dist/
npm run preview
```

## Mengubah konten
Semua data bisnis (kontak, segmen layanan, caption foto, FAQ) ada di `src/data.ts`. Foto menu ada di `public/images/menu/` (versi besar + `-sm` untuk thumbnail).
Jika domain berubah, ganti `cateringbundamia.vercel.app` di `index.html`, `public/robots.txt`, dan `public/sitemap.xml`.
