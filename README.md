# Job Portal

A full-stack hiring platform that connects employers with job seekers.

> 🚧 In development: built step by step as a 12-week project. See [PLAN.md](PLAN.md).

## Tech stack

| Layer | Technology |
|---|---|
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL |
| Frontend | React (Vite), Tailwind CSS, TanStack Query |
| Auth | Sessions (templates), JWT (API) |
| Testing | pytest-django |
| DevOps | Docker Compose, GitHub Actions |
| Hosting | Render, Neon, Vercel, Cloudinary |

## Features

- [x] Custom user model with Employer and Job Seeker roles
- [ ] Company profiles; create, edit and delete jobs
- [ ] Job search, filters and pagination
- [ ] Apply with a PDF resume (validated, private)
- [ ] Application pipeline: pending, shortlisted, rejected
- [ ] Employer and job seeker dashboards
- [ ] REST API with JWT and Swagger docs
- [ ] React frontend
- [ ] Docker, CI and live deployment

## Run locally (Windows)

Requirements: Python 3.12+, Docker Desktop, Git.

```powershell
# 1. Get the code
git clone https://github.com/Insyya/Job-Portal-.git
cd Job-Portal-

# 2. Virtual environment and packages
python -m venv venv
venv\Scripts\activate
pip install -r requirements-dev.txt

# 3. Settings: copy the example and set a SECRET_KEY
copy .env.example .env

# 4. Start PostgreSQL
docker compose up -d

# 5. Create tables and an admin user
python manage.py migrate
python manage.py createsuperuser

# 6. Run
python manage.py runserver
```

Open http://127.0.0.1:8000/admin/ and http://127.0.0.1:8000/health/.

## Tests

```powershell
pytest
```

## Project structure

```
config/          Django settings, URLs, WSGI/ASGI
accounts/        Custom user model (Employer / Job Seeker)
.env.example     Template for local settings (copy to .env)
docker-compose.yml  Local PostgreSQL
PLAN.md          12-week build plan
```
