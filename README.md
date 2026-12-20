# ClientFlow

A full-stack CRM (Customer Relationship Management) app for small businesses and agencies. Users can register, log in, and manage their customers, with each business's data kept separate from others.

## Features

- Register and login with JWT authentication
- Passwords hashed with bcrypt
- Business-wise data isolation (each user only sees their own business's customers)
- Role-based access control (admin / employee) on protected endpoints
- Customers: create, list, view, update, delete
- Search customers by name, company or email
- React login and customer management UI
- Light and dark theme toggle
- Stay logged in after page refresh

## Tech Stack

**Backend**
- Python, FastAPI
- SQLAlchemy ORM, Alembic migrations
- PostgreSQL
- Pydantic validation, python-jose (JWT), bcrypt

**Frontend**
- React, Vite
- Plain CSS with custom design

## Project Structure

```
ClientFlow/
├── backend/
│   ├── app/
│   │   ├── core/        (config, security, dependencies)
│   │   ├── database/    (engine, session, base)
│   │   ├── models/      (User, Business, Customer)
│   │   ├── routers/     (auth, customers)
│   │   └── schemas/     (Pydantic models)
│   ├── alembic/         (database migrations)
│   └── requirements.txt
└── frontend/
    └── src/
        ├── pages/       (CustomersPage, CustomerForm, ThemeToggle)
        ├── services/    (API calls)
        └── App.jsx
```

## Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+

### 1. Database
Create a database named `clientflow_db` in PostgreSQL.

### 2. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
```

Create `backend/.env`:
```
DATABASE_URL=postgresql+pg8000://postgres:YOUR_PASSWORD@localhost:5432/clientflow_db
SECRET_KEY=your_long_random_secret
```

Run migrations and start the server:
```bash
alembic upgrade head
uvicorn app.main:app --port 8000
```

API docs: http://127.0.0.1:8000/docs

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open http://127.0.0.1:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account and business |
| POST | `/api/auth/login` | Get JWT token |
| GET | `/api/auth/me` | Current user |
| GET | `/api/auth/admin-only` | Admin-only test route |
| GET | `/api/customers` | List customers (supports `?search=`, `skip`, `limit`) |
| POST | `/api/customers` | Create customer |
| GET | `/api/customers/{id}` | Get customer |
| PUT | `/api/customers/{id}` | Update customer |
| DELETE | `/api/customers/{id}` | Delete customer |

## Screenshots

_Add screenshots here: login page, customers list, add customer form, dark and light theme._

## Future Scope

- Leads, sales pipeline, tasks, and projects
- Email verification and forgot password
- Payment integration
- Deployment (Render + Vercel)

## Author

**Ankit Yadav** — [GitHub](https://github.com/Ankityadav-18)