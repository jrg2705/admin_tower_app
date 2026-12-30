# Admin Tower App

API y backend para la administración de torres / condominios.

Comunicación entre la administradora y los condominos: avisos, mantenimiento, facturación, reservas de áreas comunes y más.

## Stack

- **Django 5.2** + **Django REST Framework**
- Autenticación **JWT** (`simplejwt`)
- Roles: `ADMIN`, `SUPERVISOR`, `OWNER`, `TENANT`, `RESIDENT`

## Módulos actuales

| App | Funcionalidad |
|-----|----------------|
| `accounts` | Usuarios y roles |
| `estates` | Torres (Estate) y apartamentos |
| `billing` | Contratos, facturas y pagos |
| `maintenance` | Reportes de mantenimiento con estados |
| `comms` | Anuncios y mensajes privados |
| `bookings` | Amenidades y reservas |

## Arranque local

```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

- Admin: http://127.0.0.1:8000/admin/
- API: http://127.0.0.1:8000/api/
- Token JWT: `POST /api/token/` con `username` y `password`

## Despliegue en Render (gratis)

1. Crea un **Web Service** conectado a este repositorio (rama `feat/initial-project-setup` o `main`).
2. Build command: `pip install -r requirements.txt && python manage.py migrate --noinput && python manage.py collectstatic --noinput`
3. Start command: `gunicorn core.wsgi:application`
4. Añade un **PostgreSQL** free y vincula `DATABASE_URL`.
5. Variables de entorno:
   - `SECRET_KEY` (genera una aleatoria)
   - `DEBUG=False`
   - `ALLOWED_HOSTS=.onrender.com`
   - `DATABASE_URL` (automática si vinculas la DB)

## API principal

| Recurso | Endpoint |
|---------|----------|
| Login JWT | `POST /api/token/` |
| Refresh | `POST /api/token/refresh/` |
| Usuarios | `/api/users/` |
| Torres | `/api/estates/` |
| Apartamentos | `/api/apartments/` |
| Facturas | `/api/invoices/` |
| Mantenimiento | `/api/maintenance-requests/` |
| Anuncios | `/api/announcements/` |
| Reservas | `/api/bookings/` |

## Roadmap

- [ ] Informe mensual de gastos
- [ ] Actas de asamblea y junta directiva
- [ ] Marketplace solo de la comunidad
- [ ] Notificaciones en tiempo real
- [ ] Frontend web / PWA para administradora y condominos
