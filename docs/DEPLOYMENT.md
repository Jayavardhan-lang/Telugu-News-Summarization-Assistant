# Deployment Guide

## Backend — Render

1. Push your code to a GitHub repository
2. Go to [render.com](https://render.com) and create a **New Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables:
   - `GEMINI_API_KEY` = your key
   - `SECRET_KEY` = random 32+ char string
   - `ALLOWED_ORIGINS` = https://your-app.vercel.app
6. Deploy

## Frontend — Vercel

1. Go to [vercel.com](https://vercel.com) and import your GitHub repo
2. Configure:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add environment variable:
   - `VITE_API_URL` = https://your-backend.onrender.com
4. Deploy

## Post-Deployment

- Update `ALLOWED_ORIGINS` in Render with your Vercel domain
- Change admin password via `DEFAULT_ADMIN_PASSWORD` env variable
- Change `SECRET_KEY` to a cryptographically random string
