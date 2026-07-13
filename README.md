# 🇧🇩 Bangladesh Travel Explorer

দেশের ভেতরের ভ্রমণ স্পট আবিষ্কার করুন — একটি ফুল-স্ট্যাক TypeScript ভ্রমণ আবিষ্কার প্ল্যাটফর্ম।

## Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Recharts, React Hook Form + Zod
- **Backend:** Next.js API Routes, TypeScript
- **Database:** MongoDB + Mongoose
- **Auth:** JWT (HttpOnly cookies), bcrypt password hashing

## Features

- Public home page with hero search, categories, featured spots, live stats chart, testimonials, blog highlights, newsletter and CTA sections
- `/explore` — search, multi-field filtering (category, division, rating), sorting, pagination, skeleton loaders
- `/spots/[id]` — public details page with image gallery, key info, reviews & ratings, related spots
- JWT-based auth with demo login, protected `/spots/add` and `/spots/manage` routes (middleware-guarded)
- Full CRUD for travel spots + reviews with server-side validation (Zod)
- Seed script with 13 real Bangladeshi travel spots and demo accounts

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `MONGODB_URI` | Your MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | A long random string used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `NEXT_PUBLIC_APP_URL` | Base URL of the app (`http://localhost:3000` in dev) |

### 3. Seed the database

This creates a demo user, demo admin, and 13 real Bangladeshi travel spots with sample reviews.

```bash
npm run seed
```

### 4. Run the dev server

```bash
npm run dev
```

Visit **http://localhost:3000**.

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| User | `user@demo.com` | `user1234` |
| Admin | `admin@demo.com` | `admin1234` |

Use the **"Demo Login"** button on the `/login` page to auto-fill the user credentials.

## Project Structure

```
src/
├── app/                  → Pages & API routes (App Router)
│   ├── api/               → REST API endpoints
│   ├── spots/[id]/        → Public spot details page
│   ├── spots/add/         → Protected: add a spot
│   ├── spots/manage/      → Protected: manage your spots
│   ├── explore/, login/, register/, about/, contact/, blog/, privacy/, terms/
├── components/
│   ├── layout/            → Navbar, Footer
│   ├── home/               → Landing page sections
│   ├── spots/               → SpotCard, FilterBar, ReviewsSection, etc.
│   └── ui/                  → Button, Input, Select, RatingStars
├── lib/                   → db.ts, auth.ts, auth-edge.ts, validators.ts, AuthContext.tsx
├── models/                → Mongoose schemas (User, Spot, Review)
├── data/                  → Seed data (real Bangladesh travel spots)
├── scripts/seed.ts         → DB seed script
├── types/                 → Shared TypeScript interfaces
└── middleware.ts           → Route protection for /spots/add & /spots/manage
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import the project on [vercel.com](https://vercel.com).
3. Add the environment variables from `.env.example` in the Vercel project settings.
4. Deploy. Run `npm run seed` locally (pointed at your production `MONGODB_URI`) once to populate the database.

## Notes

- Images are referenced via Unsplash URLs for the seed data; the "Add Spot" form accepts any public image URL.
- Passwords are hashed with bcrypt; JWTs are stored in HttpOnly cookies (not accessible to client-side JS).
- Middleware uses `jose` (Edge-compatible) to verify tokens for route protection, while API routes use `jsonwebtoken` (Node runtime).
