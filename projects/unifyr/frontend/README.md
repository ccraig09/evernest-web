# Unifyr Frontend

Video-first event discovery platform built with Next.js 16, TypeScript, and Tailwind CSS.

## Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |
| `npm run test`  | Run Jest tests           |

## Project Structure

```
src/
├── app/          # Next.js App Router pages
├── components/   # Shared UI components
├── features/     # Domain feature modules
├── lib/          # API client & utilities
└── data/         # Mock/seed data
```

See [Architecture Documentation](../docs/FRONTEND_ARCHITECTURE.md) for detailed structure and conventions.

## Documentation

- [Frontend Architecture](../docs/FRONTEND_ARCHITECTURE.md) - Folder structure, patterns, and conventions
- [Frontend Spec](../docs/FRONTEND_SPEC_v4.md) - Feature requirements and design spec
- [Component Map](../docs/COMPONENT_MAP.md) - UI component inventory
- [API Routes](../docs/API_ROUTES.md) - Backend API documentation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix primitives)
- **State**: TanStack React Query + React Context
- **Forms**: React Hook Form + Zod

## Contributing

1. Create a feature branch from `master`
2. Follow the [architecture conventions](../docs/FRONTEND_ARCHITECTURE.md#conventions)
3. Run tests and linting before committing
4. Open a pull request with a clear description
