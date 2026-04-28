# Ai Outfit / StyleMatch

This repository contains the StyleMatch backend (Django) and frontend (Next.js) for the Ai Outfit project.

Quick start (dev):

Backend

```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
set DJANGO_USE_SQLITE=true
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

Frontend

```bash
cd frontend
npm install
set NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
npm run dev -- --hostname 127.0.0.1 --port 3002
```

Notes:
- Add a GitHub Personal Access Token (or authenticate) if pushing from CI or an unauthenticated machine.
- Media files are stored in `media/` in development.
