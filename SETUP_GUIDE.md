# 🇧🇩 Bangladesh Travel Explorer — সম্পূর্ণ সেটআপ গাইড

Install থেকে শুরু করে Live Deploy পর্যন্ত ধাপে ধাপে গাইড।

---

## ধাপ ০: যা যা আগে থেকে থাকতে হবে (Prerequisites)

| জিনিস | কেন লাগবে | ডাউনলোড লিংক |
|---|---|---|
| **Node.js** (v18.18+ অথবা v20+) | Next.js চালানোর জন্য | https://nodejs.org (LTS ভার্সন নিন) |
| **npm** | Node.js এর সাথেই আসে | — |
| **একটি কোড এডিটর** | VS Code সুপারিশকৃত | https://code.visualstudio.com |
| **MongoDB Atlas অ্যাকাউন্ট** (ফ্রি) | ডেটাবেজ হোস্ট করার জন্য | https://www.mongodb.com/cloud/atlas/register |
| **GitHub অ্যাকাউন্ট** | কোড রাখা ও Vercel এ ডিপ্লয়ের জন্য | https://github.com |

টার্মিনালে চেক করুন Node.js ইনস্টল আছে কিনা:

```bash
node -v
npm -v
```

`v18.x.x` বা তার বেশি দেখালে ঠিক আছে।

---

## ধাপ ১: প্রজেক্ট ফাইল প্রস্তুত করা

আমার দেওয়া `bangladesh-travel-explorer.zip` ফাইলটি extract করুন। এরপর VS Code এ ফোল্ডারটি খুলুন, অথবা টার্মিনালে সেই ফোল্ডারে যান:

```bash
cd bangladesh-travel-explorer
```

VS Code থেকে খুলতে চাইলে টার্মিনালে:
```bash
code .
```

---

## ধাপ ২: Dependencies ইনস্টল করা

প্রজেক্ট ফোল্ডারের ভেতরে টার্মিনাল ওপেন করে (VS Code এ `Ctrl + ~` চাপুন) রান করুন:

```bash
npm install
```

এতে ১-২ মিনিট লাগতে পারে। শেষে `node_modules` নামের একটা ফোল্ডার তৈরি হবে — এখানে Next.js, React, MongoDB drivers ইত্যাদি সব প্যাকেজ থাকবে।

> ⚠️ যদি কোনো error আসে, `npm install --legacy-peer-deps` দিয়ে আবার চেষ্টা করুন।

---

## ধাপ ৩: MongoDB Atlas এ ফ্রি ডেটাবেজ বানানো

### ৩.১ — অ্যাকাউন্ট ও Cluster তৈরি

1. https://www.mongodb.com/cloud/atlas/register এ গিয়ে ফ্রি অ্যাকাউন্ট খুলুন
2. **"Build a Database"** ক্লিক করুন → **M0 (FREE)** টায়ার সিলেক্ট করুন
3. Cloud Provider হিসেবে **AWS**, রিজিওন হিসেবে কাছাকাছি কোনো এশিয়ান রিজিওন (যেমন Mumbai) বেছে নিন
4. Cluster নাম দিন (যেমন `Cluster0`) → **Create**

### ৩.২ — Database User তৈরি

1. **"Database Access"** (বাম পাশের মেনু) → **"Add New Database User"**
2. Username ও Password দিন (Password টা মনে রাখুন, পরে লাগবে)
3. **"Read and write to any database"** পারমিশন দিয়ে **Add User**

### ৩.৩ — Network Access (সব জায়গা থেকে অ্যাক্সেস)

1. **"Network Access"** → **"Add IP Address"**
2. **"Allow Access from Anywhere"** ক্লিক করুন (`0.0.0.0/0`) — ডেভেলপমেন্টের জন্য সহজ, পরে চাইলে নির্দিষ্ট IP তে সীমিত করা যায়
3. **Confirm**

### ৩.৪ — Connection String সংগ্রহ

1. **"Database"** পেজে ফিরে গিয়ে আপনার Cluster এ **"Connect"** ক্লিক করুন
2. **"Drivers"** সিলেক্ট করুন
3. একটা কানেকশন স্ট্রিং দেখাবে, এরকম:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. এটা কপি করে রাখুন, `<username>` ও `<password>` এর জায়গায় আপনার তৈরি করা ইউজারনেম/পাসওয়ার্ড বসান, এবং `mongodb.net/` এর পরে ডেটাবেজের নাম যোগ করুন:
   ```
   mongodb+srv://myuser:mypass123@cluster0.xxxxx.mongodb.net/travel-explorer?retryWrites=true&w=majority
   ```

---

## ধাপ ৪: Environment Variables সেট করা

প্রজেক্ট রুটে `.env.example` ফাইলটি কপি করে `.env.local` নামে নতুন ফাইল বানান:

```bash
cp .env.example .env.local
```

(Windows এ Command Prompt হলে: `copy .env.example .env.local`)

এখন `.env.local` ফাইলটি এডিটরে খুলে এভাবে পূরণ করুন:

```env
# ধাপ ৩ থেকে পাওয়া আপনার নিজের কানেকশন স্ট্রিং বসান
MONGODB_URI=mongodb+srv://myuser:mypass123@cluster0.xxxxx.mongodb.net/travel-explorer?retryWrites=true&w=majority

# যেকোনো দীর্ঘ, এলোমেলো স্ট্রিং দিন (নিচে জেনারেট করার কমান্ড দেওয়া আছে)
JWT_SECRET=এখানে-একটা-লম্বা-র্যান্ডম-সিক্রেট-বসান

JWT_EXPIRES_IN=7d
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**`JWT_SECRET` জেনারেট করার সহজ উপায়** (টার্মিনালে রান করুন):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

এটা যা প্রিন্ট করবে সেটা কপি করে `JWT_SECRET=` এর পরে বসিয়ে দিন।

> 🔒 `.env.local` ফাইলটি কখনো GitHub এ পাবলিশ করবেন না — এটা `.gitignore` তে আগে থেকেই বাদ দেওয়া আছে।

---

## ধাপ ৫: ডেটাবেজ Seed করা (ডেমো ডেটা বসানো)

এই কমান্ডটি চালালে ডেটাবেজে ডেমো ইউজার, ডেমো অ্যাডমিন এবং ১৩টি বাস্তব বাংলাদেশি ভ্রমণ স্পট (রিভিউসহ) তৈরি হয়ে যাবে:

```bash
npm run seed
```

সফল হলে টার্মিনালে এরকম দেখাবে:

```
✅ Seed complete!
--------------------------------------
Demo User  → user@demo.com  / user1234
Demo Admin → admin@demo.com / admin1234
Seeded 13 spots with reviews.
--------------------------------------
```

> ❌ Error আসলে সাধারণত `MONGODB_URI` ভুল অথবা Network Access ঠিকমতো সেট হয়নি — ধাপ ৩.৩ ও ৩.৪ আবার চেক করুন।

---

## ধাপ ৬: ডেভেলপমেন্ট সার্ভার চালু করা

```bash
npm run dev
```

টার্মিনালে দেখাবে:
```
▲ Next.js 14.2.35
- Local: http://localhost:3000
✓ Ready in 1.2s
```

ব্রাউজারে খুলুন → **http://localhost:3000**

---

## ধাপ ৭: অ্যাপ টেস্ট করা

- **হোমপেজ** — Hero slider, Categories, Featured Spots (seed করা ডেটা দেখাবে), Stats চার্ট সব লোড হচ্ছে কিনা দেখুন
- **`/explore`** — সার্চ, ফিল্টার (ক্যাটাগরি/বিভাগ/রেটিং), সর্ট, পেজিনেশন টেস্ট করুন
- **লগইন** — `/login` এ গিয়ে **"Demo Login"** বাটনে ক্লিক করুন (অটো-ফিল হয়ে যাবে: `user@demo.com` / `user1234`) → Login করুন
- **`/spots/add`** — লগইন করা অবস্থায় নতুন স্পট যোগ করে দেখুন
- **`/spots/manage`** — নিজের যোগ করা স্পট দেখুন, ডিলিট করে দেখুন
- **Details পেজে রিভিউ দিন** — যেকোনো স্পটে ঢুকে রেটিং+কমেন্ট দিয়ে রিভিউ সাবমিট করুন

সব ঠিকভাবে কাজ করলে backend + frontend + database + auth — সবকিছু সফলভাবে কানেক্টেড।

---

## ধাপ ৮: GitHub এ কোড পুশ করা

```bash
git init
git add .
git commit -m "Initial commit: Bangladesh Travel Explorer"
```

GitHub এ নতুন empty repository বানিয়ে (README/gitignore ছাড়া) এই কমান্ডগুলো চালান:

```bash
git remote add origin https://github.com/<your-username>/bangladesh-travel-explorer.git
git branch -M main
git push -u origin main
```

---

## ধাপ ৯: Vercel এ Live ডিপ্লয় করা

1. https://vercel.com এ GitHub দিয়ে সাইন আপ করুন
2. **"Add New Project"** → আপনার GitHub রিপো সিলেক্ট করুন → **Import**
3. Framework Preset অটোমেটিক **Next.js** ধরে নেবে — কিছু বদলানোর দরকার নেই
4. **"Environment Variables"** সেকশনে `.env.local` এর প্রতিটা ভ্যারিয়েবল যোগ করুন:

   | Key | Value |
   |---|---|
   | `MONGODB_URI` | আপনার Atlas কানেকশন স্ট্রিং |
   | `JWT_SECRET` | আপনার জেনারেট করা সিক্রেট |
   | `JWT_EXPIRES_IN` | `7d` |
   | `NEXT_PUBLIC_APP_URL` | ডিপ্লয়ের পর যেই URL পাবেন (প্রথমে `https://placeholder.vercel.app` দিয়ে রাখুন, ডিপ্লয়ের পর সঠিক URL দিয়ে আপডেট করে **Redeploy** করুন) |

5. **Deploy** ক্লিক করুন — ১-২ মিনিটে লাইভ হয়ে যাবে
6. লাইভ হওয়ার পর Vercel যেই URL দেবে সেটা দিয়ে `NEXT_PUBLIC_APP_URL` আপডেট করে আবার Deploy করুন (Settings → Environment Variables → Redeploy)

> 💡 Production ডেটাবেজে seed data বসাতে চাইলে, আপনার লোকাল `.env.local` এ Atlas URI রেখেই `npm run seed` চালালেই হবে — কারণ এটা তো একই ক্লাউড ডেটাবেজ।

---

## সাধারণ সমস্যা ও সমাধান (Troubleshooting)

| সমস্যা | সমাধান |
|---|---|
| `MONGODB_URI is missing` error | `.env.local` ফাইল আছে কিনা ও ভ্যারিয়েবল নাম ঠিক আছে কিনা চেক করুন, dev সার্ভার রিস্টার্ট করুন |
| MongoDB কানেক্ট হচ্ছে না | Atlas এর Network Access এ `0.0.0.0/0` যোগ করা আছে কিনা দেখুন |
| `npm install` এ error | Node.js ভার্সন v18.18+ কিনা চেক করুন (`node -v`) |
| লগইনের পর সাথে সাথে লগআউট হয়ে যাচ্ছে | `JWT_SECRET` ঠিকমতো সেট করা আছে কিনা দেখুন |
| ছবি লোড হচ্ছে না | `next.config.js` এ `images.remotePatterns` এ সেই ডোমেইন যোগ করা আছে কিনা দেখুন (Unsplash আগে থেকেই যোগ করা আছে) |
| `/spots/add` এ গেলে লগইনে রিডাইরেক্ট করছে যদিও লগইন করা | কুকি ক্লিয়ার করে আবার লগইন করুন, ব্রাউজারের DevTools → Application → Cookies চেক করুন |

---

## Demo Credentials (সাবমিশনের জন্য)

| Role | Email | Password |
|---|---|---|
| User | `user@demo.com` | `user1234` |
| Admin | `admin@demo.com` | `admin1234` |
