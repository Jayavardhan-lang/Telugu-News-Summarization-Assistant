# Telugu News Summarization Assistant

AI-powered web application for Telugu journalists to generate summaries, headlines, social media content, tags, and category predictions from Telugu news articles using Google Gemini.

---

## Project Structure

```
├── backend/          FastAPI + SQLite backend
├── frontend/         React + Vite + Tailwind frontend
├── docs/             Documentation
└── .env.example      Environment variables template
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Copy and fill environment variables
copy .env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_key_here

# Run the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be at `http://localhost:8000`
Interactive docs at `http://localhost:8000/docs`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
copy .env.example .env.local
# Set VITE_API_URL= (leave empty to use proxy)

# Start dev server
npm run dev
```

The app will be at `http://localhost:5173`

---

## Default Login

| Field    | Value     |
|----------|-----------|
| Username | `admin`   |
| Password | `admin@123` |

Change these in your `.env` file before production deployment.

---

## Environment Variables (Backend)

| Variable                 | Description                        |
|--------------------------|------------------------------------|
| `GEMINI_API_KEY`         | Google Gemini API key (required)   |
| `SECRET_KEY`             | JWT signing secret (change this!)  |
| `DEBUG`                  | Enable debug mode (false)          |
| `DEFAULT_ADMIN_USERNAME` | Admin username (default: admin)    |
| `DEFAULT_ADMIN_PASSWORD` | Admin password (default: admin@123)|
| `ALLOWED_ORIGINS`        | Comma-separated CORS origins       |

---

## Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Click "Get API Key"
3. Create a new project or use existing
4. Copy the key and paste in `.env` as `GEMINI_API_KEY`

---

## Features

- **9 AI outputs** per article: short summary, detailed summary, key points, highlights, 5 headlines, Facebook/Instagram/WhatsApp/Twitter captions, tags, category
- **Authentication**: JWT-based admin login
- **Dashboard**: Stats, category breakdown, recent activity
- **History**: All processed articles with delete and re-view
- **Dark/Light mode**: Persisted to localStorage
- **Telugu Unicode**: Full support with Noto Sans Telugu font
- **Responsive**: Works on mobile, tablet, desktop
