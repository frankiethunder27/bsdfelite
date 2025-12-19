# Variate AI - Deployment Guide

This guide walks you through deploying the Variate AI application to production.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Internet                             │
└─────────────────────────┬───────────────────────────────────┘
                          │
         ┌────────────────┴────────────────┐
         │                                 │
         ▼                                 ▼
┌─────────────────┐              ┌─────────────────┐
│  Vercel (CDN)   │              │    Backend      │
│  - React SPA    │   /routes/*  │  - FastAPI      │
│  - Static files │ ────────────►│  - Python 3.13  │
└─────────────────┘              └─────────────────┘
    Frontend                         Your Server
```

## Prerequisites

- GitHub/GitLab/Bitbucket account with your repo
- Vercel account (free tier works)
- A server for the backend (Railway, Render, DigitalOcean, AWS, etc.)

---

## Part 1: Deploy the Backend

### Option A: Deploy to Railway (Recommended - Easy)

1. Go to [railway.app](https://railway.app) and sign in
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Set the **Root Directory** to `backend`
5. Railway will auto-detect Python/FastAPI
6. Add environment variables:
   ```
   BROWSER_API_KEY=<generate-a-secure-key>
   ```
7. Deploy! Note the URL (e.g., `https://variate-ai-backend.up.railway.app`)

### Option B: Deploy to Render

1. Go to [render.com](https://render.com) and sign in
2. Create a new "Web Service"
3. Connect your GitHub repo
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variable: `BROWSER_API_KEY=<your-key>`
6. Deploy! Note the URL.

### Option C: Deploy to Your Own Server

```bash
# On your server
cd /var/www
git clone <your-repo-url> variate-ai
cd variate-ai/backend

# Install dependencies
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Create .env file
echo "BROWSER_API_KEY=your-secure-key-here" > .env

# Run with systemd or supervisor
uvicorn main:app --host 0.0.0.0 --port 8000
```

For production, use NGINX as a reverse proxy with HTTPS.

---

## Part 2: Deploy the Frontend to Vercel

### Step 1: Import Project

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Configure the project:

   | Setting | Value |
   |---------|-------|
   | **Framework Preset** | Vite |
   | **Root Directory** | `frontend` |
   | **Build Command** | `corepack enable && yarn build` |
   | **Output Directory** | `dist` |
   | **Install Command** | `corepack enable && yarn install` |

### Step 2: Configure Environment Variables

In Vercel Dashboard → Your Project → Settings → Environment Variables:

| Variable | Value | Description |
|----------|-------|-------------|
| `VITE_API_URL` | `https://your-backend-url.com` | Your backend API URL |
| `VITE_API_HOST` | `your-backend-url.com` | Backend hostname (without https://) |
| `VITE_API_PATH` | `` (empty) | Leave empty unless using custom path |
| `VITE_API_PREFIX_PATH` | `` (empty) | Leave empty unless using custom path |

**Example:**
```
VITE_API_URL=https://variate-ai-backend.up.railway.app
VITE_API_HOST=variate-ai-backend.up.railway.app
```

### Step 3: Deploy

1. Click "Deploy"
2. Wait for the build to complete
3. Visit your deployed URL!

---

## Part 3: Configure CORS on Backend

Update your FastAPI backend to allow requests from your Vercel domain.

In `backend/main.py`, add CORS middleware:

```python
from fastapi.middleware.cors import CORSMiddleware

def create_app() -> FastAPI:
    app = FastAPI()
    
    # Add CORS middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",  # Local dev
            "https://your-app.vercel.app",  # Your Vercel URL
            "https://your-custom-domain.com",  # Custom domain if any
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    
    app.include_router(import_api_routers())
    # ... rest of your code
```

---

## Troubleshooting

### DEPLOYMENT_NOT_FOUND Error

This error occurs when:
1. **SPA routes fail** - Fixed by `vercel.json` rewrites (already configured)
2. **Wrong deployment URL** - Use the current deployment URL from Vercel dashboard
3. **Deleted deployment** - Preview deployments expire; use production URL

### API Calls Failing

Check the browser console for errors:
- **CORS errors**: Update backend CORS settings
- **404 errors**: Verify `VITE_API_URL` is set correctly
- **Network errors**: Ensure backend is running and accessible

### Build Failures

1. Check Vercel build logs
2. Ensure all environment variables are set
3. Try: `corepack enable && yarn install && yarn build` locally

---

## Environment Variables Reference

### Frontend (Vercel)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Full backend URL (https://...) |
| `VITE_API_HOST` | Optional | Backend hostname only |
| `VITE_WS_API_URL` | Optional | WebSocket URL for real-time features |
| `DATABUTTON_EXTENSIONS` | Optional | JSON config for Firebase/Stack auth |

### Backend

| Variable | Required | Description |
|----------|----------|-------------|
| `BROWSER_API_KEY` | Yes | API key for authentication |
| `DATABUTTON_EXTENSIONS` | Optional | JSON config for Firebase auth |

---

## Local Development

```bash
# Terminal 1: Backend
cd backend
./install.sh  # First time only
./run.sh

# Terminal 2: Frontend  
cd frontend
corepack enable
yarn install  # First time only
yarn dev
```

Visit http://localhost:5173

---

## Custom Domain Setup

1. In Vercel: Settings → Domains → Add
2. Add your domain and follow DNS instructions
3. Update backend CORS to include new domain
4. Redeploy frontend

