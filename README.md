# SAI Academy — Full-Stack Architecture

Website, domain-organized course catalog, reviews system, and admissions inquiry API for **SAI Academy (Unit of Sun Software College, Since 2001)**, promoted by **R. Satheesh Babu** in Mayiladuthurai, Tamil Nadu.

## Architecture Overview

```text
d:\Sai-Academy\
├── frontend/                     # React 19 + TypeScript + Vite + Tailwind CSS v4
│   ├── public/                   # Static assets (favicon.svg)
│   ├── src/
│   │   ├── app/                  # Root shell with hash routing (App.tsx)
│   │   ├── assets/               # Authentic bundled photographs
│   │   ├── components/
│   │   │   ├── common/           # Logo, WhatsAppIcon
│   │   │   ├── layout/           # Navbar, Footer, MobileStickyBar
│   │   │   └── sections/         # Hero, Divisions, About, DomainsOverview, OrangeStatement, Gallery, ScheduleAndReviews, AdmissionsCta
│   │   ├── pages/                # Dedicated CoursesPage.tsx (Domain -> Sub-domain -> Programs)
│   │   ├── data/                 # Resilient offline fallback catalog
│   │   ├── hooks/                # useAcademyData.ts, useHashRoute.ts
│   │   ├── services/             # Typed REST API client (api.ts)
│   │   ├── types/                # Frontend domain interfaces
│   │   └── utils/                # whatsapp.ts, schedule.ts (IST open status), media.ts
│   ├── index.html                # SEO metadata & JSON-LD schema
│   ├── package.json
│   └── vite.config.ts            # Dev proxy /api -> http://127.0.0.1:5000
│
├── backend/                      # Node.js + Express 5 + TypeScript REST API + Admin Portal
│   ├── admin/                    # Self-contained Admin Management Portal (served at /admin)
│   │   ├── index.html            # Login & dashboard UI shell
│   │   ├── admin.css             # Matching brand styles (White / Orange / Charcoal)
│   │   └── admin.js              # Full CRUD client (Domains, Sub-domains, Courses, Enquiries, Reviews, Info)
│   ├── data/                     # Runtime JSON storage (store.json, inquiries.json, reviews.json)
│   ├── src/
│   │   ├── config/               # Environment config + Admin credentials (env.ts)
│   │   ├── controllers/          # Public & Admin HTTP handlers
│   │   ├── data/                 # Initial seed data (academy.seed.ts)
│   │   ├── middleware/           # adminAuth.ts, requestLogger, errorHandler
│   │   ├── routes/               # Express routes (/api/v1/* and /api/v1/admin/*)
│   │   ├── services/             # store.service.ts, auth.service.ts, catalog, review, inquiry
│   │   ├── types/                # Shared DTOs & interfaces
│   │   ├── utils/                # Server-side WhatsApp URL builder
│   │   ├── app.ts                # Express app factory (serves /admin & /api/v1)
│   │   └── server.ts             # Server bootstrap & graceful shutdown
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── package.json                  # Root workspace scripts
└── README.md
```

## REST API Endpoints

Base URL: `http://127.0.0.1:5000/api/v1`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/v1/health` | Service health check & uptime |
| `GET` | `/api/v1/academy` | Brand info, About (English & Tamil), founder, offers, divisions, and weekly schedule |
| `GET` | `/api/v1/domains` (or `/courses`) | Hierarchical Domains → Sub-domains → Courses (`?domain=...&subdomain=...&q=...`) |
| `GET` | `/api/v1/services` | Creative Graphics Design studio services |
| `GET` | `/api/v1/reviews` | Public student reviews, average rating & total vote count (phones hidden) |
| `POST` | `/api/v1/reviews` | Validates & saves a new student review (phone stored privately) |
| `GET` | `/api/v1/inquiries` | Lists stored admission inquiries |
| `POST` | `/api/v1/inquiries` | Validates & stores a new inquiry, returning `{ inquiry, whatsappUrl }` |

## Pages & Navigation

- **Home (`#/`)**: Hero, 4 Institutional Wings, About Us (Since 2001, bilingual Tamil/English), 9 Course Domains overview, Exclusive Offers band, Campus Gallery (lightbox), Opening Hours (live IST status) + Student Reviews (with Leave a Review form), and Admissions Inquiry Form.
- **Courses (`#/courses` & `#/courses?domain=<slug>`)**: Dedicated, separate Courses Page organized across **9 Domains**, **16 Sub-domains**, and **63 Programs** with sticky horizontal domain tabs, sub-domain filters, live search, and direct WhatsApp inquiry buttons on every course and design service.

## Admin Management Portal

Served directly from `backend/admin/` when the backend is running:

- **URL:** `http://127.0.0.1:5000/admin`
- **Default dev credentials** (configure via `backend/.env` before deploying):
  - Username: `admin`
  - Password: `saiacademy2001`
- **Capabilities:** Full CRUD over **Domains, Sub-domains, Courses, and Design Studio Services**, **Academy Info / Offers / Weekly Opening Hours**, **Enquiries status tracking** (`new` / `contacted` / `enrolled`) with 1-click WhatsApp follow-up, and **Reviews moderation** (including private reviewer phone numbers visible only to signed-in admins).

## Quick Start

```bash
npm run build            # Build backend & frontend
npm run start:backend    # Start API at http://127.0.0.1:5000
npm run dev:frontend     # Start frontend at http://localhost:5173
```
