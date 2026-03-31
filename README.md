# Everywear Bangladesh e-Commerce Platform

A production-ready luxury fashion storefront tailored for the Bangladesh market, running on Next.js 14 App Router and Supabase. Features encompass a complete shopping UX, secure admin portals, dynamic content configuration, abandoned cart recovery, and seamless light/dark mode implementations.

## Features
- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Zustand (Persist)
- **Backend & Auth**: Supabase PostgreSQL + Auth
- **Admin Utilities**: CMS Content editing, Order Management, Secure Setting Toggles
- **Emails**: Resend + React Email integration
- **Security**: AES-256-GCM encryption at-rest for site configurations

---

## Local Setup & Deployment

### 1. Repository & Packages
Clone the repository and install the Node modules.
```bash
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env.local` and populate all variables.
- `ENCRYPTION_KEY` is absolutely **vital** to perform global settings management. Run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` to securely generate one.

### 3. Database & Seeding
1. Access your Supabase project's SQL Editor dashboard.
2. Execute the migration scripts located in `lib/supabase/migrations/` sequentially (001 through 006).
3. **Execute `007_master_seed.sql`** to automatically inject the 20 store products, your physical address, and create your initial admin profile.

### 4. Admin Account & Access
If `007_master_seed.sql` was executed, simply open the app and log in at `/login` with:
- **Email**: `admin@everywear.com`
- **Password**: `Admin123!`

*(Make sure to change the password or delete the account immediately in a live production environment).*

### 5. Config (SSLCommerz)
You can directly link SSLCommerz or Resend keys without modifying code constraints.
1. Sign into the admin dashboard and navigate to **Settings**.
2. Click **Payment Settings**, enable SSLCommerz, insert your `Store ID` and `Store Password`, and hit **Save**. They are encrypted out-of-the-box into `site_settings`.

---

## Vercel Deployment Checklist
1. Connect your GitHub repository to Vercel.
2. Ensure you have transposed **ALL** the Environment Variables from your `.env.local` into Vercel Project Settings before clicking deploy.
3. The built-in `vercel.json` file will automatically configure the automated cart cron endpoint once Vercel detects it.
