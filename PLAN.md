# Job Portal: 12-Week Learning and Build Plan

## Goals

1. Learn **Django** by building a real project.
2. Get strong at **SQL and PostgreSQL**.
3. Learn **Django REST Framework** and turn the app into an API.
4. Connect a **React** frontend to Django and ship a **live, free** portfolio project.

**Time:** 1–2 hours a day · **Cost:** $0

## Rules for every week

- Commit to Git every day, with clear messages.
- Write at least one test for every feature.
- Use PostgreSQL from day 1, never SQLite.
- Never commit secrets. They go in `.env` (see `.env.example`).
- Each week ends with something that works.

## Free stack

| Purpose | Tool |
|---|---|
| Backend | Django, Django REST Framework |
| Database | PostgreSQL (Docker locally, **Neon** in production) |
| Frontend | React (Vite), Tailwind CSS, TanStack Query |
| Tests | pytest-django, DRF APIClient |
| CI | GitHub Actions |
| Backend hosting | **Render** (free web service) |
| Frontend hosting | **Vercel** (connect only in Week 8, Root Directory = `frontend/`) |
| Resume storage | **Cloudinary** (private files) |
| Monitoring | UptimeRobot (pings `/health/`), Sentry (free plan) |

---

## Stage 1: Django core (Weeks 1–3)

### Week 1: Setup and data model
| Day | Learn | Build | Done |
|---|---|---|---|
| 1 | venv, pip, Git, project vs. app | Project `config`, push to GitHub | ✅ |
| 2 | PostgreSQL, `.env` settings | Settings from env, Postgres in Docker | ✅ (run `docker compose up -d`) |
| 3 | Custom user model (before the first `migrate`) | `accounts.User` with a `role` field | ✅ |
| 4 | Models, fields, relations | `companies` app: `Company` | ⬜ |
| 5 | ForeignKey, choices, migrations | `jobs` app: `Job`; `applications` app: `Application` | ⬜ |
| 6 | Django admin | Register all models, add sample data | ⬜ |
| 7 | Review | Draw the database diagram yourself | ⬜ |

**Done when:** the admin panel works with real data in PostgreSQL.

### Week 2: Pages and users
| Day | Learn | Build |
|---|---|---|
| 1 | URLs, views, templates | **Landing page** (short intro + "I'm hiring" / "I'm looking for a job" / "Sign in" buttons) and job list |
| 2 | Template inheritance, static files | `base.html` with a simple layout |
| 3 | Class-based views (ListView, DetailView) | Job list and detail |
| 4 | Authentication | Register with the role pre-selected from the landing page button, login, logout; after login, send each user to their role's dashboard |
| 5 | Forms and ModelForms | Employers create and edit jobs |
| 6 | Mixins and permissions | Only owners can edit or delete their jobs |
| 7 | pytest-django | Tests for job creation and permissions |

### Week 3: Applying for jobs and first deploy
- Job seekers apply to a job (no duplicate applications).
- Resume upload: PDF only, size limit, **private** (only the applicant and that employer can download).
- Employers change application status: pending, shortlisted, rejected.
- Dashboards for both roles.
- **Super admin (start):** add an `admin` role. The super admin uses Django's built-in `/admin/` (created with `createsuperuser`) to manage users, verify employers and remove spam jobs.
- `seed_demo` management command with sample data.
- **First deploy:** Render + Neon, with `DEBUG=False`.

**Stage 1 result:** a working Job Portal online, built with plain templates (keep them simple, no heavy styling).

---

## Stage 2: SQL and PostgreSQL (Weeks 4–5)

### Week 4: Raw SQL in `psql`, on your own tables
| Day | Topic | Exercise |
|---|---|---|
| 1 | SELECT, WHERE, ORDER BY, LIMIT | Latest 10 jobs in a city |
| 2 | GROUP BY, HAVING, COUNT | Jobs with more than 5 applications |
| 3 | INNER and LEFT JOIN | Jobs with zero applications |
| 4 | Subqueries, CTEs | Each employer's most-applied job |
| 5 | Window functions | Rank applicants per job by date |
| 6 | Indexes, EXPLAIN ANALYZE | Find and speed up a slow job search |
| 7 | Transactions | Apply and update a counter safely |

### Week 5: The ORM vs. SQL
- `filter`, `Q`, `F`, `annotate`, `aggregate`
- `select_related` and `prefetch_related`; find N+1 queries with django-debug-toolbar
- Rewrite the Week 4 queries with the ORM and compare them using `.query`
- **Employer report:** jobs, total applications, shortlisted and rejected counts
- Search, filters (location, type, salary) and pagination

---

## Stage 3: REST API (Weeks 6–7)

### Week 6: DRF basics
| Day | Learn |
|---|---|
| 1 | REST, HTTP methods, status codes, Postman |
| 2 | Serializers and ModelSerializer |
| 3 | APIView (the manual way first) |
| 4 | Generic views |
| 5 | ViewSets and Routers |
| 6 | Nested data and validation |
| 7 | API tests with `APIClient` |

### Week 7: Real API features
- JWT with djangorestframework-simplejwt
- Custom permissions (`IsEmployer`, `IsOwner`, `IsAdmin`)
- Admin API endpoints: platform stats, block/unblock users, verify employers, remove jobs
- django-filter, search, pagination
- Resume upload through the API
- Swagger docs with drf-spectacular at `/api/docs/`
- CORS with django-cors-headers, rate limiting with DRF throttling

---

## Stage 4: React frontend (Weeks 8–10)

The frontend lives in `frontend/` in this repo.

| Week | Build |
|---|---|
| 8 | Vite setup, **landing page** with role-based sign-up buttons, login and register, JWT handling, protected routes, job list with search, filters and pagination |
| 9 | Job detail, apply with resume upload, job seeker dashboard |
| 10 | Employer dashboard: post and edit jobs, applicants, status changes, report charts. **Super admin dashboard:** platform stats (users, employers, jobs, applications), block/unblock users, verify employers, moderate job posts |

Also: a "Waking up server…" loader (Render free plan sleeps) and one-click demo login buttons.

---

## Stage 5: Production (Week 11)
- Dockerfile + Docker Compose for the whole project
- `DEBUG=False`, WhiteNoise for static files, `manage.py check --deploy` passes
- Cloudinary for resumes
- GitHub Actions: lint (ruff, eslint) + tests on every push
- Sentry for errors, UptimeRobot pinging `/health/`
- Deploy: Render (API) + Neon (DB) + Vercel (frontend)

## Week 12: Buffer and portfolio
- Catch up on anything that slipped
- README: screenshots, architecture and database diagrams, live demo link, demo logins, API docs link
- 2-minute demo video
- Optional: email notifications when an application's status changes
