# Money Shepherd Backend

Spiritual finance management platform backend built with NestJS, Prisma, and PostgreSQL.

## Tech Stack

- **Framework**: NestJS 11
- **ORM**: Prisma 7
- **Database**: PostgreSQL 16
- **Authentication**: JWT with Passport
- **Validation**: class-validator + class-transformer
- **Package Manager**: pnpm

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- Docker & Docker Compose

### 1. Install Dependencies

```bash
cd projects/money-shepherd/backend
pnpm install
```

### 2. Start PostgreSQL

```bash
docker compose up -d db
```

This starts PostgreSQL on port **5434** (to avoid conflicts with other projects).

### 3. Set Up Environment

Copy the example environment file:

```bash
cp env.example .env
```

The default `.env` is pre-configured for the Docker setup.

### 4. Generate Prisma Client & Run Migrations

```bash
pnpm prisma:generate
pnpm prisma:migrate
```

### 5. Seed the Database

```bash
pnpm prisma:seed
```

This creates the default pricing tiers (Free, Steward, Shepherd Plus).

### 6. Start the Development Server

```bash
pnpm start:dev
```

The API will be available at: `http://localhost:3002/api/v1`

## Development Commands

| Command | Description |
|---------|-------------|
| `pnpm start:dev` | Start in watch mode |
| `pnpm build` | Build for production |
| `pnpm start:prod` | Start production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests |
| `pnpm dev:stack` | Start Postgres + dev server |
| `pnpm stack:down` | Stop Docker containers |

### Prisma Commands

| Command | Description |
|---------|-------------|
| `pnpm prisma:generate` | Generate Prisma client |
| `pnpm prisma:migrate` | Run migrations (dev) |
| `pnpm prisma:studio` | Open Prisma Studio GUI |
| `pnpm db:reset` | Reset database (destructive!) |

## API Routes

All routes are prefixed with `/api/v1`.

### Authentication

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/auth/signup` | Create new user | Public |
| POST | `/auth/login` | Login, get tokens | Public |
| GET | `/auth/me` | Get current user | Required |
| POST | `/auth/refresh` | Refresh access token | Refresh Token |
| POST | `/auth/logout` | Logout, invalidate refresh | Required |

### Users

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/users/me` | Get user profile | Required |
| PATCH | `/users/me` | Update profile | Required |

### Households

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/households/current` | Get current household | Required |
| PATCH | `/households/current` | Update household | Required |
| GET | `/households/current/members` | Get household members | Required |

### Accounts

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/accounts` | List all accounts | Required |
| GET | `/accounts/:id` | Get account details | Required |
| POST | `/accounts` | Create account | Required |
| PATCH | `/accounts/:id` | Update account | Required |
| DELETE | `/accounts/:id` | Archive account | Required |

### Transactions

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/transactions` | List transactions (paginated) | Required |
| GET | `/transactions/:id` | Get transaction details | Required |
| POST | `/transactions` | Create manual transaction | Required |
| PATCH | `/transactions/:id` | Update transaction | Required |
| POST | `/transactions/:id/splits` | Create/update splits | Required |
| PATCH | `/transactions/:id/review` | Mark as reviewed | Required |

**Query Parameters** for `GET /transactions`:
- `accountId` - Filter by account
- `category` - Filter by category
- `startDate` / `endDate` - Date range
- `search` - Search in description/merchant
- `isReviewed` - Filter by review status
- `page` / `limit` - Pagination

### Envelopes

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/envelopes` | List envelopes with spending | Required |
| GET | `/envelopes/summary` | Dashboard summary | Required |
| GET | `/envelopes/:id` | Get envelope details | Required |
| POST | `/envelopes` | Create envelope | Required |
| PATCH | `/envelopes/:id` | Update envelope | Required |
| DELETE | `/envelopes/:id` | Archive envelope | Required |
| POST | `/envelopes/assign` | Batch assign funds | Required |
| POST | `/envelopes/reallocate` | Move funds between envelopes | Required |

### Investments

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/investments/overview` | Portfolio overview | Required |
| GET | `/investments/positions` | List positions (paginated) | Required |

### Insights (AI)

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/insights` | List insights | Required |
| POST | `/insights/refresh` | Generate new insights | Required |
| PATCH | `/insights/:id/dismiss` | Dismiss insight | Required |
| PATCH | `/insights/:id/pin` | Toggle pin status | Required |

### Billing

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/billing/pricing-tiers` | List pricing tiers | Public |
| GET | `/billing/subscription` | Get current subscription | Required |
| POST | `/billing/checkout-session` | Create checkout (stub) | Required |

### Imports

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/imports/statements` | Upload CSV/PDF statement | Required |
| GET | `/imports/:id` | Check import status | Required |
| POST | `/imports/plaid/link-token` | Get Plaid link token (stub) | Required |
| POST | `/imports/plaid/exchange-public-token` | Exchange Plaid token (stub) | Required |

### Dashboard

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/dashboard/summary` | Full dashboard summary | Required |

### Health

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/health` | Basic health check | Public |
| GET | `/health/db` | Database connectivity check | Public |

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── migrations/         # Migration files
│   └── seed.ts             # Seed data
├── src/
│   ├── common/
│   │   ├── decorators/     # @CurrentUser, @Public, @Roles
│   │   ├── guards/         # JwtAuthGuard, RolesGuard
│   │   └── strategies/     # JWT strategies
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── modules/
│   │   ├── auth/           # Authentication
│   │   ├── users/          # User profiles
│   │   ├── households/     # Household management
│   │   ├── accounts/       # Financial accounts
│   │   ├── transactions/   # Transactions & splits
│   │   ├── envelopes/      # Budget envelopes
│   │   ├── investments/    # Investment overview
│   │   ├── billing/        # Pricing & subscriptions
│   │   ├── ai/             # Insights & AI usage
│   │   ├── imports/        # CSV/PDF/Plaid imports
│   │   └── health/         # Health checks
│   ├── app.module.ts       # Root module
│   └── main.ts             # Entry point
├── docker-compose.yml      # PostgreSQL setup
├── package.json
└── tsconfig.json
```

## Data Model Overview

### Core Entities

- **User**: Authentication, profile, spiritual preferences
- **Household**: Container for accounts, envelopes, transactions (solo or couple)
- **HouseholdMember**: Join table with roles (OWNER, PARTNER)
- **Account**: Bank accounts, credit cards, BNPL, investments
- **Transaction**: Income and expenses with categorization
- **SplitTransaction**: Envelope splits and couples allocation
- **Envelope**: Budget categories with targets and groups
- **Investment**: Read-only portfolio positions

### Billing & AI

- **PricingTier**: FREE, STEWARD, SHEPHERD_PLUS
- **Subscription**: Household subscription status
- **AIUsageLog**: Token usage tracking per model
- **Insight**: AI-generated observations and encouragements

### Imports

- **StatementImport**: CSV/PDF upload tracking

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `3002` |
| `API_PREFIX` | Route prefix | `api/v1` |
| `CORS_ORIGIN` | Allowed origin | `http://localhost:3000` |
| `DATABASE_URL` | PostgreSQL connection | See env.example |
| `JWT_SECRET` | JWT signing key | Required |
| `JWT_EXPIRES_IN` | Access token expiry | `15m` |
| `JWT_REFRESH_SECRET` | Refresh token key | Required |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | `7d` |
| `OPENAI_API_KEY` | OpenAI API key | Optional |
| `PLAID_CLIENT_ID` | Plaid client ID | Optional (V1) |
| `PLAID_SECRET` | Plaid secret | Optional (V1) |
| `STRIPE_SECRET_KEY` | Stripe secret | Optional (V1) |

## Notes for Frontend Integration

1. **Authentication Flow**:
   - Call `/auth/signup` or `/auth/login` to get `accessToken` and `refreshToken`
   - Include `Authorization: Bearer <accessToken>` on all protected routes
   - Use `/auth/refresh` when access token expires

2. **Household Context**:
   - The JWT payload includes `householdId`
   - All data queries are automatically scoped to the user's household

3. **Envelopes Summary**:
   - Use `/envelopes/summary` for the dashboard "Ready to Steward" card
   - Use `/envelopes` for the full envelope list with spending calculations

4. **Insights**:
   - Call `/insights/refresh` to generate new AI insights
   - Insights are persisted and can be dismissed/pinned

## License

UNLICENSED - Private project

