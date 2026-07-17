# Improtex Group — Vebsayt

Backend: **Node.js (Express)** · Frontend: **React (Vite)** · Çoxdillilik: **AZ / EN / RU** (react-i18next).

## Struktur
```
improtex-web/
├─ backend/      # Express API (əlaqə forması, sağlamlıq yoxlaması, prod-da statik build)
└─ frontend/     # React + Vite (əsas sayt, dizayn sistemi, i18n)
```

## İşə salma (development)
İki terminal:

```bash
# 1) Backend
cd backend
npm install
npm run dev        # http://localhost:4000

# 2) Frontend
cd frontend
npm install
npm run dev        # http://localhost:5173  (/api -> :4000 proxy)
```

## Production build
```bash
cd frontend && npm install && npm run build   # frontend/dist yaradır
cd ../backend && npm install && npm start      # dist-i statik verir + API
```

## Qeydlər
- Frontend hazırda SPA-dır. SEO üçün gələcəkdə SSR/prerender (məs. vite-plugin-ssr və ya Next.js-ə köçürmə) əlavə oluna bilər.
- Əlaqə formasının e-poçt göndərişi backend/routes/contact.js içində nodemailer ilə qoşulur (.env-ə baxın).
- Brend rəngləri və şriftlər loqoya uyğun dəqiqləşdiriləcək (frontend/src/styles.css :root).
