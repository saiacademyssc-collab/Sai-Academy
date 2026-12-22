# Cloudflare Deployment Guide — SAI Academy

## 1. Frontend Deployment on Cloudflare Pages

In your **Cloudflare Pages** project settings:

| Setting | Value |
| --- | --- |
| **Root directory** | `frontend` |
| **Framework preset** | `Vite` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Node.js version** | `20` or higher (`NODE_VERSION=20`) |

Included automatically in `frontend/public/`:
- `_headers` — Security headers + 1-year immutable caching for `/assets/*` and clean revalidation for `index.html`.
- `_redirects` — SPA fallback (`/* /index.html 200`).
- `favicon.png` & `sai-logo.png` — Official SAI Academy branding.

Included at repository root:
- `wrangler.toml` — Points Cloudflare Pages directly to `frontend/dist`.

### Environment Variable (When Connecting Backend API)

In **Cloudflare Pages → Settings → Environment variables**:

```env
VITE_API_BASE_URL=https://<your-backend-host>/api/v1
```

> **Note:** Until `VITE_API_BASE_URL` is set, the frontend runs cleanly on Cloudflare Pages using its bundled catalog data with **zero failed API requests**, and all course **Enquire** buttons redirect straight to WhatsApp (`+91 94431 87730`).

---

## 2. Backend API & Admin Dashboard Hosting

Because `backend/` runs **Express 5** with persistent local JSON files (`backend/data/*.json`) and serves the **Admin Portal** at `/admin`, deploy `backend/` to a Node.js host with a persistent disk (e.g., **Render**, **Railway**, or **Fly.io**):

| Setting | Value |
| --- | --- |
| **Root directory** | `backend` |
| **Build command** | `npm run build` |
| **Start command** | `npm run start` |

Set these environment variables on your backend host:

```env
NODE_ENV=production
PORT=5000
CORS_ORIGIN=https://<your-custom-domain>
ALLOW_PAGES_DEV=true
WHATSAPP_NUMBER=919443187730
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong-unique-password>
DATA_DIR=./data
```

Once deployed:
- **Public API:** `https://<your-backend-host>/api/v1/health`
- **Admin Dashboard:** `https://<your-backend-host>/admin` (or root `/`, which redirects to `/admin`)
- Copy `https://<your-backend-host>/api/v1` into Cloudflare Pages as `VITE_API_BASE_URL` and trigger a redeploy of `frontend/`.
