# URL Shortener Platform

A modern, fast, and feature-rich URL shortener built with FastAPI, React (Vite), MySQL, and Redis.

## Features
- **URL Shortening**: Create short, easy-to-share links.
- **User Authentication**: Secure Login and Signup system using JWT.
- **Analytics**: Real-time click tracking (stored in Redis).
- **Interactive Demo**: Built-in demo page to showcase features.
- **Modern UI**: Sleek dashboard built with Tailwind CSS and Framer Motion.

---

## 🛠 Prerequisites
- Python 3.10+
- Node.js & npm
- Docker & Docker Compose

---

## 🚀 Setup Instructions

### Option 1: Full Docker Setup (Recommended)
You can run the entire stack (Frontend, Backend, DB, Redis) with a single command:
```bash
docker-compose up --build -d
```
*   **Frontend**: [http://localhost:5173](http://localhost:5173)
*   **API**: [http://localhost:8005](http://localhost:8005)
*   **MySQL**: Running on port `33062` internally
*   **Redis**: Running on port `6380` internally

### Option 2: Manual Setup (Development)

#### 1. Database & Cache (Docker)
```bash
docker-compose up -d db redis
```

### 2. Backend (FastAPI)
1. Navigate to the root directory.
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv url_short_venv
   source url_short_venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r app/requirements.txt
   ```
4. Configure `.env` file:
   ```env
   DATABASE_URL=mysql+pymysql://appuser:apppassword@localhost:33062/url_shortener
   ```
5. Run migrations:
   ```bash
   export PYTHONPATH=$PYTHONPATH:.
   python3 migrate_db.py
   ```
6. Start the server:
   ```bash
   uvicorn app.main:app --reload --port 8005
   ```

### 3. Frontend (React)
1. Navigate to the frontend directory:
   ```bash
   cd url-shortener-frontend/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 📁 Project Structure
- `app/`: FastAPI backend logic (routes, services, models).
- `url-shortener-frontend/`: React frontend application.
- `migrate_db.py`: Script to handle database schema updates.
- `docker-compose.yml`: Container configuration for MySQL and Redis.

## 📺 Demo Configuration
To update the video in the Demo page:
1. Open `url-shortener-frontend/frontend/src/pages/Demo.jsx`.
2. Update the `DEMO_VIDEO_URL` constant with your video link or local asset path.
