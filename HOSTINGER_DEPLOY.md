# Hostinger Deployment & Environment Variables Guide

## 1. Environment Variables Setup (Hostinger hPanel)
In **Hostinger hPanel -> Websites -> Manage -> Environment Variables** (or in your local `.env` before running `npm run build`), add the keys listed in `.env.example`:

- `VITE_APP_NAME` — Institute Display Title (`Aarambh Scholars Academy`)
- `VITE_SUPPORT_PHONE` — Top bar & footer helpline
- `VITE_WHATSAPP_NUMBER` — Numeric country code + mobile (`919823055400`)
- `VITE_CONTACT_EMAIL` — Admissions email
- `VITE_CAMPUS_ADDRESS` — Flagship branch address & GST receipt header
- `VITE_GSTIN` — Coaching GSTIN printed on fee receipts
- `VITE_ADMIN_EMAIL`, `VITE_TEACHER_EMAIL`, `VITE_STUDENT_EMAIL`, `VITE_PARENT_EMAIL` — Portal sign-in emails
- `VITE_ERP_DEMO_PASSCODE` — ERP sign-in passcode (pre-filled for demo, validated on submit)
- `VITE_POWERED_BY_NAME` / `VITE_POWERED_BY_URL` — Footer attribution link (`Geersoft` / `https://www.geersoft.in`)

> Note: Never commit `.env` to Git (it is excluded by `.gitignore`). Only `.env.example` is tracked.

## 2. Option A — Hostinger Node / Vite Git Auto-Deploy
1. Push repository to GitHub/GitLab and connect it inside Hostinger **Git / Web Apps**.
2. Set **Build Command**: `npm install && npm run build`
3. Set **Output Directory**: `dist`
4. Add all `VITE_*` variables under **Environment Variables** in Hostinger hPanel and trigger **Deploy**.

## 3. Option B — Hostinger Shared Hosting (`public_html`) Upload
1. Create a local `.env` (copied from `.env.example`) with your production credentials.
2. Run `npm run build` locally — Vite compiles `dist/` with your `.env` values and copies `public/.htaccess` automatically.
3. Upload the entire contents of `dist/` (including `.htaccess`) into `public_html/` via Hostinger File Manager.
4. `public/.htaccess` ensures refreshing `/courses`, `/results`, `/about`, or `/erp/overview` works cleanly without 404 errors.
