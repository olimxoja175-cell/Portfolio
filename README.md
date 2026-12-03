# Portfolio

Olimxo‘ja Ismoilovning shaxsiy portfolio sayti: uch tilda (o‘zbek, ingliz, rus), tungi va kunduzgi mavzu bilan.

**Texnologiyalar:** Next.js, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis. Ma’lumotlar Django admin panel orqali boshqariladi.

## Tuzilishi

- `src/` — sayt (Next.js).
  - `src/data/published.json` — saytda ko‘rinadigan ma’lumotlarning nashr qilingan nusxasi.
  - `src/i18n/ui.ts` — tugma va sarlavha matnlari (uch tilda).
- `public/media/` — nashr qilingan rasmlar va CV fayllari.
- `backend/` — Django admin panel (ma’lumotlar, rasmlar, sertifikatlar).
- `deploy/` — o‘z kompyuterni server qilib ishlatish skriptlari.

## Kompyuterda ishga tushirish

```bash
npm install
pip install -r backend/requirements.txt
cd backend && python manage.py migrate && python manage.py seed_site && python manage.py createsuperuser
```

`.env.example` dan `.env.local` yasang, keyin `start.bat` ni ishga tushiring:

- Sayt: http://localhost:3001
- Admin: http://127.0.0.1:8001/admin/

Admin ishlab turganda sayt ma’lumotni undan jonli o‘qiydi: “Saqlash” bosilsa, sayt o‘zi yangilanadi.

## Ma’lumotni yangilash va nashr qilish

Sayt Vercel’da turadi, admin esa faqat kompyuterda ishlaydi. Shuning uchun:

1. Admin panelda o‘zgartiring va saqlang.
2. `publish.bat` ni ishga tushiring. U admindagi ma’lumot va rasmlarni `src/data/published.json` hamda `public/media/` ga ko‘chirib, GitHub’ga yuboradi.
3. Vercel saytni 1–2 daqiqada o‘zi yangilaydi.

## Vercel sozlamalari

Qo‘shimcha sozlama shart emas. Aloqa formasi xabarlari Telegramga kelishi uchun Vercel’dagi loyihada ikkita o‘zgaruvchi qo‘shiladi: `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID`.
