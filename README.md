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

### 1. Database & Cache (Docker)
We use Docker Compose to run MySQL and Redis.
```bash
docker-compose up -d
```
*   **MySQL**: Running on port `33062`
*   **Redis**: Running on port `6380`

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
