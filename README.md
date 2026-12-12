# Vistara Global — Corporate Website

Corporate web application for **Vistara Global**, an IT services, strategic consulting, and specialized talent solutions company. Built with React, Vite, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Nine-Section Corporate Homepage:** Hero capability showcase, interactive Who We Are overview, 5 core service practices, differentiators, industry sectors, 4-step methodology, Client Feedback & Candidate Experiences, Careers preview, and CTA.
- **Dedicated Service & Inner Pages:** Individual detail pages for all five service categories (`/services/:slug`), About Us (`/about`), Industries (`/industries`), Careers with filterable roles and application modal (`/careers`), Insights & Article reader (`/insights/:slug`), and Contact Us (`/contact`).
- **Supabase Backend Persistence:** Contact inquiries (`public.contact_inquiries`) and job applications (`public.career_applications`) persist to Supabase Postgres with Row-Level Security (RLS) restricting public access to validated `INSERT` operations only.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and populate your Supabase project URL and publishable key:
   ```bash
   cp .env.example .env
   ```

3. **Run local development server**
   ```bash
   npm run dev
   ```
   To preview on mobile devices over the same Wi-Fi network:
   ```bash
   npm run dev -- --host
   ```

4. **Build for production**
   ```bash
   npm run build
   ```
