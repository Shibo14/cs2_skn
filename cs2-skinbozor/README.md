# 🎮 SkinBozor - CS2 Skin Trading Telegram Mini App

O'zbekiston uchun CS2 skin savdo platformasi - Telegram Mini App sifatida!

![SkinBozor](https://img.shields.io/badge/SkinBozor-v1.0.0-purple)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3-cyan)

## ✨ Xususiyatlar

### 🛒 Skin Bozori
- CS2 skinlarini ko'rish va sotib olish
- Narx bo'yicha filtrlash
- Skin ma'lumotlari: Float, Paint Seed, Phase
- DMarket API integratsiyasi

### 🌳 Daraxt (Gamification)
- Kunlik SBX coin yig'ish
- Daraxt o'stirish va hosil yig'ish
- 8 soatlik cooldown
- 10-50 SBX har bir hosildan

### 👤 Profil
- SBX balans
- Olingan skinlar
- Yechib olish tarixi
- Steam Trade URL

### ❤️ Sevimlilar
- Skinlarni saqlash
- Tez kirish

## 🚀 O'rnatish

### 1. Repositoriyani klonlash
```bash
git clone https://github.com/YOUR_USERNAME/cs2-skinbozor.git
cd cs2-skinbozor
```

### 2. Dependensiyalarni o'rnatish
```bash
npm install
```

### 3. Environment o'zgaruvchilarini sozlash
```bash
cp .env.example .env
```

`.env` faylini tahrirlang:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Development serverni ishga tushirish
```bash
npm run dev
```

## 📦 Production Build

```bash
npm run build
```

## 🗄️ Supabase Database Schema

```sql
-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  telegram_id TEXT UNIQUE NOT NULL,
  username TEXT,
  sbx_balance INTEGER DEFAULT 0,
  tree_phase INTEGER DEFAULT 0,
  last_harvest TIMESTAMPTZ DEFAULT NOW(),
  clicks_left INTEGER DEFAULT 3,
  daily_claimed DATE,
  steam_trade_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Earned skins table
CREATE TABLE earned_skins (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  skin_id TEXT NOT NULL,
  skin_name TEXT NOT NULL,
  skin_image TEXT NOT NULL,
  earned_at TIMESTAMPTZ DEFAULT NOW()
);

-- Withdrawals table
CREATE TABLE withdrawals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  amount INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  account_number TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  processed_at TIMESTAMPTZ
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE earned_skins ENABLE ROW LEVEL SECURITY;
ALTER TABLE withdrawals ENABLE ROW LEVEL SECURITY;
```

## 🤖 Telegram Bot Setup

1. BotFather orqali yangi bot yarating
2. Bot tokenini oling
3. Mini App menyusini qo'shing:
   ```
   /setmenubutton
   ```
4. Web App URL kiriting (Vercel/Netlify URL)

## 🌐 Deploy

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# dist papkasini Netlify'ga drag-drop qiling
```

## 📁 Loyiha Strukturasi

```
cs2-skinbozor/
├── public/
│   └── logo.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   ├── SkinCard.tsx
│   │   ├── MarketTab.tsx
│   │   ├── TreeTab.tsx
│   │   ├── ProfileTab.tsx
│   │   ├── FavoritesTab.tsx
│   │   ├── Modals.tsx
│   │   ├── TreeSVG.tsx
│   │   └── index.ts
│   ├── hooks/
│   ├── lib/
│   │   ├── constants.ts
│   │   ├── store.ts
│   │   └── supabase.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🛠️ Texnologiyalar

- **React 18** - UI kutubxonasi
- **TypeScript** - Tip xavfsizligi
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Vite** - Build tool
- **Supabase** - Backend & Database
- **Telegram Mini Apps SDK** - Telegram integratsiya

## 📝 License

MIT License

## 👨‍💻 Muallif

Sizning ismingiz - [@telegram_username](https://t.me/telegram_username)

---

⭐ Agar loyiha yoqsa, yulduzcha qo'ying!
