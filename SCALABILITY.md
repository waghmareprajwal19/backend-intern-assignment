# Scalability & Deployment Notes

## Current architecture

Monolithic Node.js API with PostgreSQL. Modular folder structure (`modules/auth`, `modules/tasks`) allows adding new domains (e.g. `modules/notifications`) without restructuring.

## Horizontal scaling

1. **Stateless API** – JWT tokens mean no server-side session store; multiple API instances can run behind a load balancer (nginx, AWS ALB).
2. **Database connection pooling** – Use PgBouncer or Prisma connection limits when scaling instances.
3. **Read replicas** – Route read-heavy list endpoints to PostgreSQL replicas.

## Caching (Redis – optional enhancement)

- Cache `GET /tasks` responses keyed by `userId:page:filters` with short TTL (30–60s).
- Invalidate cache on create/update/delete for that user.
- Store refresh tokens or rate-limit counters in Redis for distributed deployments.

## Microservices path

| Service        | Responsibility                    |
| -------------- | --------------------------------- |
| Auth service   | Register, login, JWT issuance     |
| Task service   | Task CRUD                         |
| API gateway    | Routing, rate limit, auth verify  |

Start monolith; extract auth first when team/traffic grows.

## Observability

- Structured logging (Winston/Pino) with request IDs
- Health checks: `/api/v1/health` for orchestrators (Kubernetes liveness)
- Metrics: Prometheus + Grafana for latency and error rates

## Deployment

- **Docker**: Multi-stage build for backend; compose with Postgres + optional Redis
- **CI/CD**: GitHub Actions – lint, test, build, deploy to Railway/Render/AWS ECS
- **Secrets**: JWT_SECRET and DATABASE_URL via environment variables, never committed

## Security at scale

- Rotate JWT secrets; use short-lived access tokens + refresh tokens for production
- Restrict `ADMIN` role assignment to server-side seeding only
- WAF + HTTPS termination at load balancer
- Input validation (Zod) and ORM (Prisma) prevent SQL injection

## Estimated capacity (single small instance)

~500–1000 req/s for simple CRUD with connection pooling; bottleneck is usually the database. Scale DB and add cache before adding more API complexity.
