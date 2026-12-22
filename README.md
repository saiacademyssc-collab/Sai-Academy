# SAI Academy — Production Full-Stack Architecture

Production website, domain-organized course catalog, student reviews system, admissions inquiry tracker, and **Admin Management Portal** backed by **MongoDB** for **SAI Academy (Unit of Sun Software College, Since 2001)** in Mayiladuthurai, Tamil Nadu.

## Architecture Overview

```text
d:\Sai-Academy\
├── frontend/                     # React 19 + TypeScript + Vite + Tailwind CSS v4 (Cloudflare Workers / Pages)
│   ├── public/                   # favicon.png, sai-logo.png, _headers, _redirects
│   ├── src/
│   │   ├── app/                  # Root shell with hash routing & entrance Enquiry popup
│   │   ├── assets/               # Authentic bundled photographs & official cropped logo
│   │   ├── components/
│   │   │   ├── common/           # Logo, WhatsAppIcon, Reveal, EnquiryModal, CourseSelector
│   │   │   ├── layout/           # Navbar, Footer, MobileStickyBar
│   │   │   └── sections/         # Hero, Divisions, About, DomainsOverview, OrangeStatement, Gallery, ScheduleAndReviews, AdmissionsCta
│   │   ├── pages/                # Dedicated CoursesPage.tsx (Domain -> Sub-domain -> Programs + autocomplete)
│   │   ├── data/                 # Resilient offline fallback catalog
│   │   ├── hooks/                # useAcademyData.ts, useHashRoute.ts
│   │   ├── services/             # Typed REST API client (api.ts)
│   │   ├── types/                # Frontend domain interfaces
│   │   └── utils/                # whatsapp.ts, schedule.ts, media.ts
│   ├── .env                      # Frontend environment configuration (ignored by git)
│   ├── index.html                # SEO metadata, official favicon & JSON-LD schema
│   └── vite.config.ts            # Dev proxy /api & /admin -> http://127.0.0.1:5000
│
├── backend/                      # Node.js + Express 5 + TypeScript + MongoDB (Mongoose)
│   ├── admin/                    # Self-contained Admin Management Portal (served at /admin)
│   │   ├── index.html            # Login & responsive dashboard UI
│   │   ├── admin.css             # Matching White / Orange / Charcoal theme
│   │   └── admin.js              # Full CRUD client (Domains, Sub-domains, Courses, Enquiries, Reviews, Info)
│   ├── src/
│   │   ├── config/               # env.ts (dotenv), db.ts (Mongoose connect/disconnect)
│   │   ├── models/               # academy.model, inquiry.model, review.model, session.model (TTL)
│   │   ├── controllers/          # Public & Admin HTTP handlers
│   │   ├── data/                 # Initial seed data (auto-seeded to MongoDB when empty)
│   │   ├── middleware/           # adminAuth, rateLimiter, requestLogger, errorHandler
│   │   ├── routes/               # Express routes (/api/v1/* and /api/v1/admin/*)
│   │   ├── services/             # store, auth, catalog, review, inquiry (all MongoDB-backed)
│   │   ├── types/                # Shared DTOs & interfaces
│   │   ├── utils/                # Server-side WhatsApp URL builder
│   │   ├── app.ts                # Express app factory (CORS, security headers, trust proxy)
│   │   └── server.ts             # MongoDB bootstrap, seeding & graceful shutdown
│   ├── .env                      # Backend environment configuration (ignored by git)
│   ├── package.json
│   └── tsconfig.json
│
├── wrangler.toml                 # Cloudflare Workers Static Assets config (frontend/dist)
├── render.yaml                   # Render blueprint for backend API + Admin Portal
├── CLOUDFLARE.md                 # Production deployment guide
├── package.json                  # Root workspace scripts
└── README.md
```

## MongoDB Collections (Auto-Seeded on First Startup)

| Collection | Purpose |
| --- | --- |
| `academy_store` | Single source-of-truth document storing Academy Info, Offers, Schedule, Divisions, and all Domains → Sub-domains → Courses/Services |
| `inquiries` | Submitted student enquiries with status (`new`, `contacted`, `enrolled`) |
| `reviews` | Student reviews (reviewer phone stored privately, hidden from public `GET /api/v1/reviews`) |
| `admin_sessions` | SHA-256 hashed Admin session tokens with automatic MongoDB TTL expiration |

## Environment Configuration

Configure `backend/.env` before starting:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/sai_academy
CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
ALLOW_CLOUDFLARE_ORIGINS=true
WHATSAPP_NUMBER=919443187730
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong-unique-password>
ADMIN_SESSION_HOURS=24
```

*(Never commit `.env` files with production secrets — they are ignored by `.gitignore`.)*

## Local Run

```bash
npm run build            # Compile backend & build frontend
npm run start:backend    # Starts MongoDB-backed API + Admin Portal at http://127.0.0.1:5000/admin
npm run dev:frontend     # Starts frontend at http://localhost:5173
```

See [CLOUDFLARE.md](file:///d:/Sai-Academy/CLOUDFLARE.md) for live **Cloudflare + Render + MongoDB Atlas** deployment steps.
