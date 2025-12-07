# Unifyr Development Workflow

> **This project is part of the-lab workspace but is fully self-contained**  
> All workflow documentation is included here - no need to reference parent folders.

---

## 📁 Project Structure

```
unifyr/
├── backend/          Production NestJS API
├── frontend/         Production Next.js app
├── prototype/        Feature experiments and UI iterations
├── references/       Design inspiration and mockups
└── WORKFLOW.md       Git subtree integration (legacy)
```

---

## 🎯 Two Development Modes

### **PROJECTS MODE** (backend/ and frontend/)

**Purpose**: Production-ready code that ships to users

**Rules**:
- ✅ Strict TypeScript (no `any`)
- ✅ Full test coverage required
- ✅ Linting must pass (`npm run lint`)
- ✅ Code reviews before merge
- ✅ Complete documentation
- ✅ Follow engineering standards

**Tech Stack**:
- **Backend**: NestJS, Prisma, PostgreSQL, JWT auth
- **Frontend**: Next.js 14+, React, TypeScript, Tailwind, shadcn/ui

**When to use**: Building features for production deployment

---

### **WORKSHOP MODE** (prototype/)

**Purpose**: Fast experimentation, feature validation, UI iteration

**Rules**:
- 🚀 Speed over perfection
- 🚀 Break things, learn fast
- 🚀 No tests required
- 🚀 No linting required
- 🚀 `any` types are fine
- 🚀 Disposable code
- 🚀 Document learnings, not code

**Tech Stack**: Whatever works fastest! Typically:
- Vite + React for quick UI prototypes
- Next.js for full-stack prototypes
- Plain HTML/CSS for design explorations

**When to use**: 
- Experimenting with new features
- Testing UI/UX concepts
- Performance testing
- Validating assumptions
- Learning new technologies

---

## 🔄 Feature Development Flow

### Step 1: Prototype in `prototype/`
```bash
cd prototype/
mkdir new-social-feed-experiment
# Build quickly, test concept, gather feedback
```

**Goals**:
- Validate the idea works
- Test user experience
- Identify technical challenges
- Document learnings

### Step 2: Review & Decide
- Does this solve the problem?
- Is the UX intuitive?
- What did we learn?
- Is it worth building for production?

### Step 3: Build for Production
```bash
cd frontend/src/features/
# Create new feature following production standards
# Reference prototype for logic, but rebuild properly
```

**Requirements**:
- TypeScript strict mode
- Unit tests (≥80% coverage)
- Integration tests where applicable
- Proper error handling
- Loading states
- Accessibility (WCAG 2.1 AA)
- Documentation

### Step 4: Archive Prototype
```bash
cd prototype/
mv new-social-feed-experiment archive/new-social-feed-experiment
# Add note in archive about what was learned and what shipped
```

---

## 🎨 Design Workflow

### Lab Studio Integration
- Design explorations happen in Lab Studio (Gemini 3 agent)
- Export designs to `references/unifyr-inspo/`
- Import to `prototype/` for interactive prototypes
- Reference during production build in `frontend/`

### Design → Prototype → Production
```
Lab Studio (Figma/Design)
    ↓
references/unifyr-inspo/
    ↓
prototype/new-feature-ui/     [WORKSHOP MODE: Fast iteration]
    ↓
frontend/src/features/        [PROJECTS MODE: Production quality]
```

---

## 📋 Project-Specific Standards

### Backend Standards
- **Authentication**: JWT with refresh tokens
- **Database**: Prisma ORM with PostgreSQL
- **API Style**: RESTful with consistent error responses
- **Testing**: Jest + Supertest
- **Documentation**: Each module has README.md

### Frontend Standards
- **Architecture**: Feature-based (features/auth/, features/events/, etc.)
- **State**: React Query for server state, Context for app state
- **Styling**: Tailwind CSS + shadcn/ui components
- **Forms**: React Hook Form + Zod validation
- **Testing**: Jest + React Testing Library

### Code Organization
```
backend/src/
├── modules/          Feature modules (auth, events, users, etc.)
├── common/           Shared guards, decorators, strategies
└── prisma/           Database client

frontend/src/
├── features/         Feature modules (attendees, events, vendors, etc.)
├── components/       Shared UI components
├── lib/              Utilities and configurations
└── app/              Next.js app router
```

---

## 🚀 Getting Started

### Backend Development
```bash
cd backend/
pnpm install
cp env.example .env
# Configure DATABASE_URL and other vars in .env
pnpm run db:push
pnpm run dev
```

**Available Scripts**:
- `pnpm run dev` - Start dev server with watch mode
- `pnpm run build` - Build for production
- `pnpm run test` - Run tests
- `pnpm run lint` - Run linter
- `pnpm run db:push` - Push schema changes
- `pnpm run db:studio` - Open Prisma Studio

### Frontend Development
```bash
cd frontend/
npm install
npm run dev
```

**Available Scripts**:
- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run lint` - Run linter
- `npm run test` - Run tests

### Prototype Development
```bash
cd prototype/
# Each prototype manages its own dependencies
cd apps/my-experiment/
npm install
npm run dev
```

---

## 🧪 Testing Guidelines

### Backend Tests
- **Unit tests**: Each service method
- **Integration tests**: API endpoints
- **E2E tests**: Critical user flows
- **Coverage target**: ≥80%

### Frontend Tests
- **Component tests**: UI components
- **Hook tests**: Custom hooks
- **Integration tests**: Feature workflows
- **Coverage target**: ≥70%

### Prototypes
- Testing optional, but document what works/doesn't work

---

## 📝 Documentation Requirements

### Production Code
- README in each feature directory
- JSDoc comments for public APIs
- Complex logic gets inline comments
- Update project docs when architecture changes

### Prototypes
- Document learnings in prototype README
- Note what worked, what didn't
- Link to relevant references or inspiration
- Capture key decisions for production build

---

## 🔧 Common Tasks

### Adding a New Feature
1. Prototype in `prototype/new-feature/`
2. Validate with stakeholders
3. Create production version in `backend/src/modules/` or `frontend/src/features/`
4. Write tests
5. Update documentation
6. Archive prototype

### Debugging Issues
1. Check prototype/ for any related experiments
2. Review references/ for design intent
3. Check git history for context
4. Review tests for expected behavior

### Refactoring
1. Prototype new approach in `prototype/refactor-experiment/`
2. Benchmark performance if relevant
3. Apply to production code incrementally
4. Maintain test coverage throughout

---

## 🌐 API Integration

### Backend ↔ Frontend
- Backend runs on `localhost:3001` (configurable)
- Frontend calls API via `src/lib/api/` client
- All API routes in `backend/src/modules/*/controller.ts`
- API documentation in `backend/docs/API_ROUTES.md`

---

## 🎯 Quality Checklist

Before merging to main:

**Backend**:
- [ ] All tests pass
- [ ] Linting passes
- [ ] No TypeScript errors
- [ ] API documented
- [ ] Database migrations safe
- [ ] Error handling complete

**Frontend**:
- [ ] All tests pass
- [ ] Linting passes
- [ ] No TypeScript errors
- [ ] Accessibility checked
- [ ] Loading states handled
- [ ] Error states handled
- [ ] Mobile responsive

**Prototype**:
- [ ] Learnings documented
- [ ] Key decisions captured
- [ ] Ready to archive

---

## 🕐 Timezone Convention

All timestamps use **America/Chicago (Tulsa, Oklahoma)**.

---

## 🔗 Related Documentation

**In this project**:
- `backend/README.md` - Backend setup and architecture
- `frontend/README.md` - Frontend setup and architecture
- `references/` - Design inspiration and mockups

**In the-lab root** (if needed):
- `shared/agent-tools/ENGINEERING_STANDARDS.md` - Detailed standards
- `docs/` - Repository-wide documentation

---

## 💡 Philosophy

1. **Prototype boldly** - Fast iteration in prototype/
2. **Build carefully** - Production quality in backend/ and frontend/
3. **Document context** - Capture decisions and learnings
4. **Iterate continuously** - Production informs prototypes, prototypes inform production

---

**Unifyr**: Connecting communities through events, one feature at a time.

