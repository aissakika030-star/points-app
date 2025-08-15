# Points PRO (Full)
منصة موقع + تطبيق لتجميع النقاط، ألعاب خفيفة، ترقية منشورات، وأدوات ذكاء اصطناعي لاقتراح عناوين وهاشتاغات.

## المجلدات
- backend/ — Express + Prisma + PostgreSQL + JWT + OTP + Wallet + Games + AI
- frontend/ — Next.js (App Router) + Tailwind + تصميم احترافي + i18n (ar/en/fr)
- mobile/ — Expo (اختياري)

## نشر سريع
- Backend: Railway (+ PostgreSQL) ثم `npx prisma migrate deploy`
- Frontend: Vercel مع `NEXT_PUBLIC_API_BASE`
- Mobile: Expo EAS (غّير API_BASE في mobile/app.config.js)