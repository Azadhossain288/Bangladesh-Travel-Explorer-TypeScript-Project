# 🇧🇩 Bangladesh Travel Explorer

> Discover travel spots across Bangladesh — a full-stack TypeScript travel discovery platform.

A production-ready full-stack web application where users can discover tourist spots across Bangladesh (hills, beaches, waterfalls, historical sites, tea gardens), leave reviews, and add places they've visited themselves.

---

## ✨ Features

- 🏠 **Home page** — hero image slider, categories, featured spots, live statistics with Recharts, testimonials, blog highlights, newsletter
- 🔍 **Explore page** — search, multi-field filtering (category, division, rating), sorting, pagination, skeleton loaders
- 📍 **Details page** — image gallery, key information, reviews & ratings, related spots — fully public access
- 🔐 **JWT authentication** — register/login, HttpOnly cookies, demo login button, bcrypt password hashing
- ➕ **Protected routes** — `/spots/add` (add a spot) and `/spots/manage` (manage your spots) — guarded by middleware
- ⭐ **Review system** — average rating automatically recalculated on every new review (MongoDB aggregation pipeline)
- 📄 **Additional pages** — About, Contact, Blog, Privacy Policy, Terms of Service

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Recharts |
| **Forms** | React Hook Form + Zod validation |
| **Backend** | Next.js API Routes, TypeScript |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT (jsonwebtoken + jose), bcrypt, HttpOnly cookies |
| **Icons** | Lucide React |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/                    → REST API endpoints
│   │   ├── auth/{register,login,logout,me}/
│   │   └── spots/{route,[id],my-spots,[id]/reviews}/
│   ├── spots/[id]/              → public spot details page
│   ├── spots/add/                → protected: add a spot
│   ├── spots/manage/              → protected: manage your spots
│   └── explore/, login/, register/, about/, contact/, blog/, privacy/, terms/
├── components/
│   ├── layout/                  → Navbar, Footer
│   ├── home/                     → all home page sections
│   ├── spots/                     → SpotCard, FilterBar, ReviewsSection...
│   └── ui/                        → Button, Input, Select, RatingStars
├── lib/                         → db.ts, auth.ts, auth-edge.ts, validators.ts, AuthContext.tsx
├── models/                      → Mongoose schemas (User, Spot, Review)
├── data/spots-seed.ts            → seed data with real Bangladeshi travel spots
├── scripts/seed.ts                → database seed script
├── types/                        → shared TypeScript interfaces
└── middleware.ts                  → route protection
```

---

## 🚀 Running Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variables
Copy `.env.example` to `.env.local` and fill it in:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/travel-explorer
JWT_SECRET=your-long-random-secret-string
JWT_EXPIRES_IN=7d
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> Create a free MongoDB Atlas cluster at: [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)

### 3. Seed the database
```bash
npm run seed
```
This creates a demo user, demo admin, and real Bangladeshi travel spots.

### 4. Run the dev server
```bash
npm run dev
```
Open your browser at **http://localhost:3000**

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| User | `user@demo.com` | `user1234` |
| Admin | `admin@demo.com` | `admin1234` |

Click the **"Demo Login"** button on the `/login` page to auto-fill the user credentials.

---

## ☁️ Deploying to Vercel

1. Push the code to GitHub
2. Sign in to [vercel.com](https://vercel.com) with GitHub → **"Add New Project"** → import the repo
3. Under **Settings → Environment Variables**, add the 4 variables from `.env.local` (⚠️ `NEXT_PUBLIC_APP_URL` must be your actual Vercel URL, not `localhost`)
4. Click **Deploy**
5. After the first deploy, update `NEXT_PUBLIC_APP_URL` with the URL Vercel gives you and **Redeploy**

---

## 🧩 API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in | Public |
| POST | `/api/auth/logout` | Log out | Private |
| GET | `/api/spots` | List spots with filter/sort/pagination | Public |
| GET | `/api/spots/:id` | Get spot details | Public |
| POST | `/api/spots` | Add a new spot | Private |
| GET | `/api/spots/my-spots` | Get the current user's spots | Private |
| DELETE | `/api/spots/:id` | Delete a spot (owner/admin) | Private |
| GET/POST | `/api/spots/:id/reviews` | View/add reviews | Public/Private |

---

## 📝 License

This project was built for educational and portfolio purposes. Free to use, modify, and extend.

---

<p align="center">Made with ❤️ in Sylhet, Bangladesh</p>
