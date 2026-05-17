# Momen S. Al-Qrinawi — Personal Filmmaker & Video Editor Portfolio CV

A premium, production-ready filmmaker and video editor portfolio CV designed for **Momen S. Al-Qrinawi**. This website features a dark, cinematic, luxury editorial aesthetic and leverages high-performance caching (ISR) synced with a Supabase back-end.

---

## 🎞️ Technical Architecture & Stack

- **Framework**: Next.js 14/15/16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (v4)
- **Animations**: Framer Motion (Scroll reveal triggers, staggered lists, parallax lights)
- **Database & Authentication**: Supabase (PostgreSQL + RLS + GoTrue Auth)
- **Deployment**: Vercel (Production-ready, pre-configured revalidation triggers)
- **Caching Pattern**: SSG (Static Site Generation) + ISR (Incremental Static Regeneration) revalidating every 60 seconds for near-instant updates.

---

## 🛠️ Step-by-Step Installation & Setup

### 1. Supabase Database Provisioning
1. Sign in to your [Supabase Dashboard](https://supabase.com).
2. Click **New Project** and configure your Project Name, Database Password, and Region.
3. Once the database is ready, navigate to the **SQL Editor** tab in the sidebar.
4. Open a **New Query**, copy the contents of the `schema.sql` file in this repository, and click **Run**.
   - This creates all necessary tables (`profile`, `experiences`, `skills`, `gear`, `education`), activates **Row Level Security (RLS)**, configures public-read/auth-write policies, and inserts Momen's full initial professional seed data.

### 2. Registering your first Admin User
Since the admin pages (`/admin/dashboard`) require authentication:
1. In your Supabase project dashboard, navigate to **Authentication** -> **Users**.
2. Click **Add User** -> **Create User**.
3. Enter `momensameer1998@gmail.com` (or your preferred admin email) and assign a strong password.
4. Keep **Auto-confirm User** enabled so the account is active immediately.

### 3. Local Project Setup
To run this application locally:
1. Clone or download this project workspace.
2. In the root directory, create a `.env.local` file by copying `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
3. Open `.env.local` and fill in your Supabase connection parameters:
   - `NEXT_PUBLIC_SUPABASE_URL`: Found under **Project Settings** -> **API** -> `Project URL`.
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Found under **Project Settings** -> **API** -> `anon public` key.
   - `REVALIDATE_SECRET` & `NEXT_PUBLIC_REVALIDATE_SECRET`: Any secure random token (e.g. `momen_cinema_secret_2026`). Matches on dashboard edits to refresh caches.

4. Install the package dependencies:
   ```bash
   npm install
   ```

5. Run the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the luxury website.

---

## 🚀 Deploying to Vercel

This repository is completely configured to be deployed to Vercel in seconds:
1. Go to the [Vercel Dashboard](https://vercel.com) and click **Add New** -> **Project**.
2. Import this repository.
3. Expand **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `REVALIDATE_SECRET`
   - `NEXT_PUBLIC_REVALIDATE_SECRET`
4. Click **Deploy**. Vercel will build, optimize, compile TypeScript, and statically render the homepage.

### How the ISR Cache Sync Works
- The landing page `/` is rendered as a ultra-fast static HTML page (SSG).
- Every 60 seconds, Next.js allows background regeneration (ISR).
- When you update the profile or manage items in `/admin/dashboard`, the client automatically sends a secure `POST` request to `/api/revalidate?secret=YOUR_TOKEN`.
- This immediately purges the Vercel cache and regenerates the page. **Your updates go live instantly across the globe without redeploying!**

---

## 📂 File Architecture

```
/app
  /page.tsx                    ← Landing page (Server Component with ISR support)
  /admin
    /login/page.tsx            ← Secure Supabase Authentication panel
    /dashboard/page.tsx        ← Modern Full CRUD control dashboard
  /api
    /revalidate/route.ts       ← Cache purge endpoint
/components
  /landing
    Navbar.tsx                 ← Scrolled blur, smooth anchors
    Hero.tsx                   ← Cinema ambient projector, parallax badge
    Experience.tsx             ← Asymmetric grid, gold badges
    Skills.tsx                 ← Dual-row infinite scrolling tag cloud
    Gear.tsx                   ← Monospace DM Mono lists, category splits
    Education.tsx              ← Vertical timeline, custom indicator nodes
    Contact.tsx                ← Centered massive display email, inline social SVGs
    Footer.tsx                 ← Clean copyright, cinema quote tagline
  /admin
    Sidebar.tsx                ← Side admin panels, secure sign-out
    CrudTable.tsx              ← Generic reusable CRUD table
    Modal.tsx                  ← Animated modal overlays
    ConfirmDialog.tsx          ← Cautionary warning deletion dialog
/lib
  /supabase.ts                 ← Build-safe client (Proxy layer)
  /supabaseServer.ts           ← Build-safe server client (Async cookies awaited)
  /types.ts                    ← Typed Database definitions
/middleware.ts                 ← Router protection (Redirects unauthenticated users)
```

---

## 🎞️ Design Direction & Aesthetic Standard

- **Typography**: Display titles use the luxurious serif `Cormorant Garamond` (loaded from Google Fonts), body text uses the clean `Space Grotesk`, and badges/labels/lists use `DM Mono`.
- **Colors**: Matte black background (`#0a0a0a`), authentic light sand text (`#f0ece4`), and premium warm gold accents (`#c8a96e`).
- **Texture**: Custom mathematical CSS SVG film grain overlay injected globally to emulate premium analogue cinema tape texture.
