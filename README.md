# Backend Developer Intern – Task Management API

A scalable REST API with **JWT authentication**, **role-based access control (USER / ADMIN)**, and **Tasks CRUD**, plus a **React** frontend for testing.

## Tech stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Backend  | Node.js, Express 5, TypeScript      |
| Database | PostgreSQL + Prisma ORM             |
| Auth     | bcrypt + JWT                        |
| Docs     | Swagger UI at `/api/docs`           |
| Frontend | React 19 + Vite + React Router      |

## Features implemented

### Backend
- User registration & login with password hashing (bcrypt, 12 rounds)
- JWT authentication on protected routes
- Role-based access: users manage own tasks; admins see/manage all tasks
- Full CRUD for **Tasks** entity with pagination, search, status filter
- API versioning: `/api/v1/...`
- Centralized error handling & Zod validation
- Swagger documentation
- Rate limiting, Helmet, CORS

### Frontend
- Register & login pages
- JWT-protected dashboard
- Create, list, update status, delete tasks
- Success/error messages from API

## Quick start

### Prerequisites
- Node.js 18+
- Docker Desktop (for PostgreSQL)

### 1. Start database

```bash
docker compose up -d
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run dev
```

API: http://localhost:3000  
Swagger: http://localhost:3000/api/docs

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

UI: http://localhost:5173

## API endpoints

| Method | Endpoint              | Auth     | Description              |
| ------ | --------------------- | -------- | ------------------------ |
| POST   | `/api/v1/auth/register` | No    | Register user            |
| POST   | `/api/v1/auth/login`    | No    | Login                    |
| GET    | `/api/v1/auth/me`       | JWT   | Current user profile     |
| GET    | `/api/v1/tasks`         | JWT   | List tasks               |
| POST   | `/api/v1/tasks`         | JWT   | Create task              |
| GET    | `/api/v1/tasks/:id`     | JWT   | Get task                 |
| PATCH  | `/api/v1/tasks/:id`     | JWT   | Update task              |
| DELETE | `/api/v1/tasks/:id`     | JWT   | Delete task              |
| GET    | `/api/v1/health`        | No    | Health check             |

### Example: Register

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"Secure123"}'
```

### Example: Create task (with token)

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"Finish assignment","description":"Submit by Friday"}'
```

## Project structure

```
backend-intern-assignment/
├── backend/
│   ├── prisma/schema.prisma
│   └── src/
│       ├── config/          # env, db, swagger
│       ├── middleware/      # auth, errors
│       ├── modules/
│       │   ├── auth/        # register, login, profile
│       │   └── tasks/       # CRUD
│       └── routes/
├── frontend/
│   └── src/
│       ├── api/             # API client
│       ├── context/         # Auth state
│       └── pages/           # Login, Register, Dashboard
├── docker-compose.yml
├── postman/collection.json
├── SCALABILITY.md
└── README.md
```

## Testing with Postman

Import `postman/collection.json` into Postman.  
Set the `baseUrl` variable to `http://localhost:3000/api/v1`.  
After login, paste the token into the `token` collection variable.

## Demo accounts

Register via UI or API. For admin access, register with role `ADMIN` in the UI dropdown (demo only).

**Password rules:** min 8 characters, 1 uppercase, 1 number.

## Deliverables checklist

- [x] GitHub-ready project with README
- [x] Auth & CRUD APIs
- [x] React frontend connected to APIs
- [x] Swagger + Postman collection
- [x] Scalability note (`SCALABILITY.md`)

## License

MIT – for internship assignment submission.
