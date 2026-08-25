# CareBridge

**Healthcare that feels simple, human, and clear.**

CareBridge is a human-centered healthcare management web application that helps users manage their healthcare journey — from doctor discovery and appointments to consultations, prescriptions, medical reports, and follow-ups.

---

## Features

- **Patient Portal**: Dashboard, doctor discovery, appointment booking, care timeline, prescriptions, reports, follow-ups, notifications
- **Doctor Portal**: Dashboard, appointment management, patient records, consultations, prescriptions, follow-ups, availability management
- **Admin Portal**: User management, doctor management, appointment oversight, reports, feedback review, analytics, audit logs
- **Role-based Authentication**: JWT-based auth with PATIENT, DOCTOR, and ADMIN roles
- **Humanized UX**: Friendly error messages, loading states, empty states, animations
- **Responsive Design**: Works on desktop, tablet, and mobile browsers
- **Dark Mode**: Light, dark, and system theme support

---

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, Axios, React Router |
| Backend | Django 4.2, Django REST Framework, Simple JWT |
| Database | PostgreSQL 15 |
| DevOps | Docker, Docker Compose |

---

## Project Structure

```
carebridge/
├── frontend/                 # React web application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components by role
│   │   ├── layouts/          # Role-specific layouts
│   │   ├── services/         # API service functions
│   │   ├── context/          # React context providers
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Utility functions
│   │   ├── styles/           # Global styles
│   │   └── assets/           # Images and icons
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── backend/                  # Django REST API
│   ├── config/               # Django settings and URLs
│   ├── accounts/             # Authentication and user management
│   ├── patients/             # Patient profiles and doctor search
│   ├── doctors/              # Doctor profiles and availability
│   ├── appointments/         # Appointment booking and management
│   ├── consultations/        # Consultation records
│   ├── prescriptions/        # Prescriptions and medication items
│   ├── reports/              # Medical report uploads
│   ├── followups/            # Follow-up scheduling
│   ├── notifications/        # Internal notifications
│   ├── feedback/             # Patient feedback
│   ├── audit/                # Audit logging
│   ├── utils/                # Shared utilities
│   ├── manage.py
│   └── requirements.txt
├── database/                 # Database scripts
├── uploads/                  # Uploaded files
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose (optional)

### Option 1: Docker Compose (Recommended)

```bash
# Start all services
docker compose up --build

# Run migrations and seed demo data
docker compose exec backend python manage.py migrate
docker compose exec backend python manage.py seed_demo
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api/
- Admin: http://localhost:8000/admin/

### Option 2: Local Development

#### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp ../.env.example ../.env

# Run migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Seed demo data
python manage.py seed_demo

# Start development server
python manage.py runserver
```

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Patient | demo.patient@example.test | DemoPatient123! |
| Doctor | demo.doctor@example.test | DemoDoctor123! |
| Admin | demo.admin@example.test | DemoAdmin123! |

---

## API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login (returns JWT tokens)
- `POST /api/auth/refresh/` - Refresh access token
- `POST /api/auth/logout/` - Logout
- `GET /api/accounts/me/` - Get current user profile

### Patients
- `GET /api/patients/me/` - Get patient profile
- `PATCH /api/patients/me/` - Update patient profile
- `GET /api/patients/doctors/` - Search doctors
- `GET /api/patients/doctors/{id}/` - Doctor detail with availability

### Doctors
- `GET /api/doctors/` - List doctors (admin)
- `GET /api/doctors/me/` - Own doctor profile
- `PATCH /api/doctors/me/` - Update own profile
- `GET /api/doctors/{id}/availability/` - Doctor availability
- `POST /api/doctors/{id}/availability/` - Add availability

### Appointments
- `GET /api/appointments/` - List appointments
- `POST /api/appointments/` - Book appointment
- `GET /api/appointments/{id}/` - Appointment detail
- `PATCH /api/appointments/{id}/` - Update appointment
- `GET /api/appointments/{id}/available-slots/` - Available slots

### Consultations
- `GET /api/consultations/` - List consultations
- `POST /api/consultations/` - Create consultation
- `GET /api/consultations/{id}/` - Consultation detail
- `PATCH /api/consultations/{id}/` - Update consultation

### Prescriptions
- `GET /api/prescriptions/` - List prescriptions
- `POST /api/prescriptions/` - Create prescription
- `GET /api/prescriptions/{id}/` - Prescription detail
- `PATCH /api/prescriptions/{id}/` - Update prescription

### Reports
- `GET /api/reports/` - List reports
- `POST /api/reports/` - Upload report
- `GET /api/reports/{id}/` - Report detail
- `PATCH /api/reports/{id}/` - Update report
- `DELETE /api/reports/{id}/` - Delete report

### Follow-ups
- `GET /api/followups/` - List follow-ups
- `POST /api/followups/` - Create follow-up
- `GET /api/followups/{id}/` - Follow-up detail
- `PATCH /api/followups/{id}/` - Update follow-up

### Notifications
- `GET /api/notifications/` - List notifications
- `PATCH /api/notifications/{id}/` - Mark as read
- `POST /api/notifications/mark-all-read/` - Mark all as read

### Feedback
- `POST /api/feedback/` - Submit feedback
- `GET /api/feedback/` - List feedback

### Audit
- `GET /api/audit/logs/` - List audit logs (admin only)

---

## Development

### Backend Commands

```bash
cd backend

# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Seed demo data
python manage.py seed_demo

# Run development server
python manage.py runserver

# Run tests
python manage.py test
```

### Frontend Commands

```bash
cd frontend

# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run tests
npm test
```

---

## Running Tests

### Backend Tests

```bash
cd backend
python manage.py test
```

### Frontend Tests

```bash
cd frontend
npm test
```

---

## Environment Variables

See `.env.example` for required environment variables.

Key variables:
- `SECRET_KEY` - Django secret key
- `DEBUG` - Debug mode (True/False)
- `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` - PostgreSQL connection

---

## Security Notes

- Never commit `.env` to version control
- Change `SECRET_KEY` in production
- Use strong database passwords
- This is a demo application — not for production healthcare use
- All medical data is fictional/demo data only

---

## Limitations

- This application is for demonstration purposes only
- Not a substitute for professional medical advice
- No external API integrations (no AI diagnosis, no external healthcare APIs)
- Demo data only — no real patient records

---

## License

MIT License
