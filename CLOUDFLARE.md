git push# Production Deployment Guide — Cloudflare + Render + MongoDB Atlas

## 1. Database — MongoDB Atlas

1. Create a free/production cluster on **MongoDB Atlas**.
2. Create a database user with read/write access and allow network access (for Render, allow `0.0.0.0/0` or Render's outbound IPs).
3. Copy your connection string (example):
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/sai_academy?retryWrites=true&w=majority
   ```
   *(Collections `academy_store` and `reviews` are automatically seeded on the first startup if empty!)*

---

## 2. Backend API & Admin Portal — Render

Included at repo root: `render.yaml` Blueprint. Or configure manually in Render:

| Setting | Value |
| --- | --- |
| **Root Directory** | `backend` |
| **Build Command** | `npm install --include=dev && npm run build` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/v1/health` |

Environment variables to set in **Render → Environment**:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/sai_academy?retryWrites=true&w=majority
CORS_ORIGIN=https://<your-cloudflare-or-custom-domain>
ALLOW_CLOUDFLARE_ORIGINS=true
WHATSAPP_NUMBER=919443187730
ADMIN_USERNAME=admin
ADMIN_PASSWORD=<strong-unique-password>
ADMIN_SESSION_HOURS=24
```

> **Admin Portal URL:** `https://<your-render-url>/admin` (plain `/` also redirects to `/admin`).

---

## 3. Frontend — Cloudflare Workers Static Assets

Included at repo root: `wrangler.toml` (`[assets]` pointing to `./frontend/dist`).

| Setting | Value |
| --- | --- |
| **Build command** | `npm --prefix frontend ci && npm --prefix frontend run build` |
| **Root directory** | `/` |
| **Deploy command** | `npx wrangler deploy` |
| **Enable Preview builds** | On |
| **Protect with Cloudflare Access** | Off |

Build environment variable on Cloudflare:

```env
VITE_API_BASE_URL=https://<your-render-url>/api/v1
```

Once deployed, add your live frontend URL to `CORS_ORIGIN` on Render (and redeploy if you set `ALLOW_CLOUDFLARE_ORIGINS=false` for strict single-domain CORS).
