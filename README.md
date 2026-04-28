# Ai Outfit — StyleMatch

StyleMatch is a small e-commerce prototype: a Django REST API backend and a Next.js frontend (App Router + TypeScript). This repo contains both the API server and the storefront used for development and demos.

Contents
- `manage.py`, Django apps: `catalog`, `orders`, `accounts`, `carts`, etc. — backend API
- `frontend/` — Next.js app (storefront, client components)
- `media/` — development media uploads (images)

How this README helps
- If you want to run the project locally, this README shows exact commands for Windows PowerShell.
- If you want to contribute, it explains environment variables, DB setup, and where to look for backend/frontend code.

Prerequisites
- Python 3.11+ (project uses virtual env `.venv`)
- Node.js 18+ and npm
- Git (to clone the repository)

Quick local setup (Windows PowerShell)

1) Backend (Django)

```powershell
# from repo root
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# for local development we use SQLite by default
$env:DJANGO_USE_SQLITE = "true"

python manage.py migrate
# optional: seed demo data
python manage.py seed_stylematch

# run server on localhost:8000
python manage.py runserver 127.0.0.1:8000
```

2) Frontend (Next.js)

```powershell
cd frontend
npm install

# point the frontend to the running API
$env:NEXT_PUBLIC_API_URL = "http://127.0.0.1:8000"

# run dev server (port shown here is 3002)
npm run dev -- --hostname 127.0.0.1 --port 3002
# then open http://127.0.0.1:3002/products
```

Important environment variables
- `DJANGO_USE_SQLITE` (true|false) — set to `true` for local SQLite dev; production will use other DB settings in `stylematch/settings.py`.
- `NEXT_PUBLIC_API_URL` — frontend base URL to reach the API (e.g. `http://127.0.0.1:8000`).

Files & locations to know
- Backend API views: see `catalog/views.py` and `orders/views.py`.
- Serializers (API output and image URL handling): `catalog/serializers.py`.
- Frontend components: `frontend/components/*` (product cards, site shell, dashboard panels).

Media and static files
- During development the Django server serves `MEDIA_URL` from the `media/` folder. Avoid committing `media/` into Git — it is ignored by `.gitignore`.

Git and large files
- `node_modules/` and build artifacts are ignored. If you need to store large binaries use Git LFS or an external artifact host.

Troubleshooting
- Images not appearing in the frontend? Confirm the API returns absolute URLs for images (e.g. `http://127.0.0.1:8000/media/...`). If not, ensure requests include `request` context (backend serializer handles this).
- Git push rejected with "file >100MB"? Remove large files from history or use Git LFS.
- Windows permission problems when running git commands: run PowerShell as Administrator and ensure no other git processes are locking files.

Running tests
- Django tests: `.\.venv\Scripts\python.exe manage.py test`

Deployment notes (brief)
- This project is configured for local development. For production:
	- Use a production-ready DB (Postgres), configure `ALLOWED_HOSTS`, secure secret keys and debug flags.
	- Serve static assets via CDN and use a media storage service (S3).
	- Build the frontend (`npm run build`) and serve it from a CDN or a Node server.

Contributing
- Fork, make changes on a feature branch, open a pull request. Keep `node_modules` out of commits and include clear migration/seed instructions when changing models.

Contact / next steps
- If you want, I can:
	- add a `CONTRIBUTING.md` with coding and commit style guidelines,
	- add scripts to automate setup (`make`/PowerShell bootstrap),
	- enable Git LFS tracking for any required large binaries.

Enjoy exploring StyleMatch!

