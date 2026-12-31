# PRAGATI AI — Complete Production & Demo Hosting Guide

This guide provides three proven, hassle-free ways to host **PRAGATI AI** depending on your needs:
1. **Option 1: Free Cloud Hosting (Recommended)** — Vercel (Frontend) + Render / Railway (Backend)
2. **Option 2: Instant Public HTTPS Tunnel (60 Seconds)** — Cloudflare Tunnel / ngrok (Perfect for live jury demos)
3. **Option 3: All-in-One Docker Container** — Single-command deployment on AWS, DigitalOcean, or any Linux VPS

---

## Option 1: Free Cloud Hosting (Vercel + Render)

### Part A: Deploy the Backend on Render (Free)
1. Push your repository to **GitHub**.
2. Go to **[Render.com](https://render.com/)** and sign in.
3. Click **New +** → **Web Service**.
4. Select your GitHub repository.
5. Configure the following settings:
   - **Name**: `pragati-ai-backend`
   - **Root Directory**: `backend` (or leave empty if using root)
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Under **Environment Variables**, add:
   - `GROQ_API_KEY`: `your_groq_api_key_here`
   - `SECRET_KEY`: `<generate-a-strong-random-secret>` *(e.g., `python -c "import secrets; print(secrets.token_urlsafe(32))"`)*
   - `DATABASE_URL`: *(Optional)* If you don't provide a PostgreSQL URL, the backend automatically uses an embedded SQLite database (`pragati_ai.db`) with zero setup!
7. Click **Create Web Service**.
8. Render will provide your live API URL:
   `https://pragati-ai-backend.onrender.com`

---

### Part B: Deploy the Frontend on Vercel (Free)
1. Go to **[Vercel.com](https://vercel.com/)** and sign in.
2. Click **Add New...** → **Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect Vite:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Under **Environment Variables**, add:
   - **Key**: `VITE_BACKEND_URL`
   - **Value**: `https://pragati-ai-backend.onrender.com` *(your backend Render URL from Part A)*
6. Click **Deploy**.
7. Vercel will build and assign you a global HTTPS domain:
   `https://pragati-ai.vercel.app`

*(Note: `vercel.json` is already included in your project root to handle SPA routing automatically.)*

---

## Option 2: Instant Public Tunnel for Hackathon Demo (60 Seconds)

If your app is already running locally on your laptop and you need an immediate public link to share with judges or faculty without deploying to the cloud:

### Using Cloudflare Tunnel (Free, No Sign-up Required)
1. Download `cloudflared` or run via Windows PowerShell:
   ```powershell
   winget install --id Cloudflare.cloudflared
   ```
2. Start your local frontend and backend as normal:
   - Backend: `uvicorn main:app --port 8000`
   - Frontend: `npm run dev` (running on `http://localhost:5173`)
3. Open a terminal and run:
   ```bash
   cloudflared tunnel --url http://localhost:5173
   ```
4. Cloudflare will output an instant, secure public HTTPS URL:
   `https://pragati-ai-demo.trycloudflare.com`
5. Any evaluator or judge can open this URL on their smartphone or laptop anywhere in the world!

---

## Option 3: All-in-One Docker Deployment (VPS / Cloud VM)

If you have a Linux server (AWS EC2, DigitalOcean Droplet, Linode, or Hetzner):

1. Clone the repository onto your server:
   ```bash
   git clone https://github.com/your-username/pragati-ai.git
   cd pragati-ai
   ```

2. Copy `.env.example` to `.env` and fill in `POSTGRES_PASSWORD`, `SECRET_KEY`, and `GROQ_API_KEY`, then run Docker Compose:
   ```bash
   cp .env.example .env
   docker compose up -d --build
   ```

3. Docker Compose will automatically orchestrate:
   - **PostgreSQL 16 Database** on port `5432` with persistent volumes
   - **FastAPI Backend** on port `8000`
   - **Nginx & Built React Frontend** on port `80` with reverse proxy to `/api`

4. Access your live application at `http://your-server-ip`.

---

## Verification & Health Check Checklist

Once deployed, verify that:
- `https://your-domain/` loads the **PRAGATI AI Landing Page**.
- `https://your-domain/auth` allows 1-click login as either Field Investigator or Supervisor.
- `https://your-domain/dashboard` displays the 4-Domain Competency Radar.
- `https://your-domain/admin` loads the Supervisor Control Tower.
- Backend API Docs are accessible at `https://your-backend-url/docs`.
