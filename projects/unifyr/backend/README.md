# Unifyr Backend API

Backend API for the Unifyr event platform built with NestJS, PostgreSQL, and Prisma.

## Quick Start

### Prerequisites

- Node.js 18+
- npm
- PostgreSQL 14+

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and secrets

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Start development server
npm run start:dev
```

The API will be available at `http://localhost:3001/api/v1`

## Day-to-day backend workflow (frontend dev friendly)

### Start of day

```bash
cd backend

# Option A: npm scripts
npm run dev:stack   # ensures dockerized Postgres is up, then starts Nest in watch mode

# Option B: Justfile (requires `just`)
just up             # start Postgres in the background
npm run start:dev   # run Nest manually if you want more control
```

Notes:

- Docker exposes Postgres on `localhost:5433`, so your `.env` already points there.
- `docker compose up -d postgres` is idempotent—you can run it even if the container is already up.

### During development

- Logs: Nest now prints every HTTP request (method, path, status, duration). Leave the server tab visible to catch 4xx/5xx quickly.
- Health check: `curl http://localhost:3001/api/v1/health` confirms the API + DB are happy.
- Database view: `npm run db:studio` (or `just studio`) opens Prisma Studio at `http://localhost:5555` for inspecting users, events, etc.
- Schema change workflow:
  1. Edit `prisma/schema.prisma`
  2. `npm run db:migrate` (creates SQL + applies it)
  3. Commit the generated migration folder
- Quick data reset: `npm run db:reset` drops and recreates the dev DB (only when you’re ok losing local data).

### End of day

```bash
# Stop Nest (Ctrl+C in the terminal running start:dev)

# Shut down containers if you want a clean slate
npm run stack:down      # or `just down`

# Optional: inspect logs before leaving
docker compose logs --tail=100 postgres
```

Stopping the containers does **not** delete your data—the volume `unifyr_postgres_data` keeps everything unless you explicitly remove it.

## Monitoring & troubleshooting cheat sheet

### What to watch during development

- **Nest terminal**: shows startup info plus request logs like `GET /api/v1/auth/login 401 12ms`. Anything red/yellow warrants a quick glance.
- **Docker compose output**: run `just dev` or `docker compose logs -f postgres` to spot database restarts or permission issues.
- **Prisma Studio**: great for verifying that users/events were actually created. Close the tab when idle; it keeps a DB connection open.
- **Health endpoint**: `curl http://localhost:3001/api/v1/health` confirms the API can reach Postgres (“database”: “connected”).

### Common scenarios

1. **“Login suddenly fails”**
   - Check the Nest terminal for a matching POST `/auth/login` entry. 401 = bad creds, 500 = backend issue.
   - Hit `/api/v1/health`. If “database” != “connected”, restart Postgres (`just up`).
   - Open Prisma Studio and verify the user exists and has the right role.

2. **“Migration failed / table missing”**
   - Run `npm run db:migrate` to generate + apply a new migration.
   - If Prisma complains about missing tables (P2021), ensure migrations were applied: `npm run db:migrate:deploy`.
   - Last resort: `npm run db:reset` (drops DB, reapplies migrations, and leaves you with a clean slate).

3. **“Postgres container won’t start”**
   - `docker compose ps` to see status. Ports already in use? Stop local Postgres (`brew services stop postgresql@14`) or change host port in `docker-compose.yml`.
   - Remove crashed container: `docker compose down && docker compose up -d postgres`.

4. **“Need to inspect production-like behavior”**
   - Run `docker compose up postgres` in one tab and `npm run start:prod` after building. This mimics the compiled build.
   - Use `docker compose logs -f postgres` to ensure connections are healthy under load.

5. **“Prisma Studio shows hashing error”**
   - Usually means migrations weren’t applied (the new columns aren’t in DB). Apply them via `npm run db:migrate:deploy` and reload Studio.
   - Make sure Postgres is reachable at `localhost:5433`. If not, restart with `just up`.

Keep this section handy as a “front-end dev looking at backend” guide—these are the first checks every backend engineer performs in the real world.

## Project Structure

```
src/
├── main.ts                 # Application entry point
├── app.module.ts          # Root module
├── prisma/                # Prisma service
├── modules/               # Feature modules
│   ├── auth/             # Authentication
│   ├── users/            # User management
│   ├── events/           # Event management
│   └── health/           # Health checks
└── common/               # Shared utilities (to be added)
```

## API Endpoints

### Health Check

- `GET /api/v1/health` - Check API health status

### Authentication

- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

### Users

- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update current user profile

### Events

- `GET /api/v1/events` - List events (with filters)
- `GET /api/v1/events/:id` - Get event details
- `POST /api/v1/events` - Create event (HOST only)
- `PUT /api/v1/events/:id` - Update event (HOST, owner only)
- `DELETE /api/v1/events/:id` - Delete event (HOST, owner only)

See [API_ROUTES.md](../API_ROUTES.md) for complete API documentation.

## Development

### Running the app

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

### Database

```bash
# Generate Prisma Client
npm run prisma:generate

# Create migration
npm run prisma:migrate

# Open Prisma Studio
npm run prisma:studio
```

### Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Environment Variables

See `.env.example` for required environment variables.

## Next Steps

- [ ] Implement JWT authentication
- [ ] Add role-based access control (RBAC)
- [ ] Complete event DTOs and validation
- [ ] Implement vendor applications module
- [ ] Implement communication threads module
- [ ] Add WebSocket support for real-time messaging
