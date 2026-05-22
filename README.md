# Portfolio & Blog Website

A modern personal portfolio and blog website built with Django REST Framework (backend) and React + Vite + Bun (frontend).

## Tech Stack

### Backend
- Django 5.x
- Django REST Framework
- PostgreSQL
- Gunicorn

### Frontend
- React 19
- Vite
- Tailwind CSS v4
- Bun (package manager)

## Quick Start with Docker

```bash
# Start all services
docker-compose up --build

# Access the application
# Frontend: http://localhost
# Backend API: http://localhost:8000/api/
# Admin Panel: http://localhost:8000/admin/
```

## Development Setup

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run migrations
python manage.py migrate

# Create superuser (for admin access)
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

### Frontend

```bash
cd frontend

# Install dependencies
bun install

# Run development server
bun run dev
```

## Project Structure

```
mjishnu.dev/
├── backend/
│   ├── core/          # Django project settings
│   ├── website/       # Main app (models, views, serializers)
│   ├── manage.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── api.js       # API service
│   │   ├── App.jsx
│   │   └── index.css    # Tailwind + custom styles
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── docker-compose.dev.yml
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
DEBUG=True
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=localhost,127.0.0.1
POSTGRES_DB=portfolio_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
```

## Admin Panel

Access the Django admin at `/admin/` to manage:
- **Profile**: Your personal info (name, bio, skills, social links)
- **Projects**: Portfolio projects
- **Blog Posts**: Blog articles
- **Experience**: Work experience

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/profile/` | GET | Get profile data |
| `/api/projects/` | GET | List all projects |
| `/api/projects/featured/` | GET | Featured projects only |
| `/api/blogs/` | GET | List published blogs |
| `/api/blogs/{slug}/` | GET | Get single blog post |
| `/api/blogs/recent/` | GET | 3 most recent blogs |
| `/api/experiences/` | GET | List work experiences |
