# Money Shepherd Development Workflow

> **This project is part of the-lab workspace but is fully self-contained**  
> All workflow documentation is included here - no need to reference parent folders.

---

## 📁 Project Structure

```
money-shepherd/
├── backend/          Production NestJS API
├── frontend/         Production Next.js app
└── prototype/        Feature experiments and UI iterations
```

---

## 🎯 Two Development Modes

### **PROJECTS MODE** (backend/ and frontend/)

**Purpose**: Production-ready spiritual finance management platform

**Rules**:
- ✅ Strict TypeScript (no `any`)
- ✅ Full test coverage required
- ✅ Linting must pass (`npm run lint` or `pnpm run lint`)
- ✅ Code reviews before merge
- ✅ Complete documentation
- ✅ Financial calculations must be precise and tested

**Tech Stack**:
- **Backend**: NestJS, Prisma, PostgreSQL, JWT auth, OpenAI integration
- **Frontend**: Next.js 14+, React, TypeScript, Tailwind, shadcn/ui

**When to use**: Building features for production deployment

---

### **WORKSHOP MODE** (prototype/)

**Purpose**: Fast experimentation, financial model validation, UI iteration

**Rules**:
- 🚀 Speed over perfection
- 🚀 Break things, learn fast
- 🚀 No tests required
- 🚀 No linting required
- 🚀 `any` types are fine
- 🚀 Disposable code
- 🚀 Document learnings, not code

**When to use**: 
- Testing envelope budgeting algorithms
- Experimenting with AI financial insights
- Validating spiritual finance messaging
- UI/UX for sensitive financial data
- Transaction import flows

---

## 🔄 Feature Development Flow

### Step 1: Prototype in `prototype/`
```bash
cd prototype/
mkdir envelope-reallocation-experiment
# Build quickly, test concept, validate calculations
```

**Goals**:
- Validate financial logic is correct
- Test user experience with real-world scenarios
- Ensure spiritual messaging resonates
- Document calculation assumptions

### Step 2: Review & Decide
- Are calculations accurate?
- Is the UX clear and trustworthy?
- Does it align with spiritual finance principles?
- Is it worth building for production?

### Step 3: Build for Production
```bash
cd backend/src/modules/
# or
cd frontend/src/
# Create feature following production standards
# Extra care for financial calculations
```

**Requirements**:
- TypeScript strict mode
- Unit tests (≥80% coverage) - **especially for financial logic**
- Integration tests for transaction flows
- Proper error handling (financial errors are critical)
- Clear user feedback
- Accessibility (WCAG 2.1 AA)
- Documentation of financial formulas

### Step 4: Archive Prototype
```bash
cd prototype/
mv envelope-reallocation-experiment archive/
# Document what was learned and calculation insights
```

---

## 📋 Project-Specific Standards

### Backend Standards
- **Authentication**: JWT with refresh tokens
- **Database**: Prisma ORM with PostgreSQL
- **Financial Data**: Always use `Decimal` type (never `Float`)
- **AI Integration**: OpenAI for financial insights
- **Testing**: Jest with special focus on calculation accuracy
- **Modules**: 
  - `accounts` - Financial accounts management
  - `envelopes` - Envelope budgeting system
  - `transactions` - Transaction tracking and categorization
  - `ai` - AI-powered financial insights
  - `billing` - Subscription management
  - `households` - Multi-user household management

### Frontend Standards
- **Financial Display**: Always format currency properly
- **State Management**: React Query for server state
- **Forms**: React Hook Form + Zod validation
- **Sensitive Data**: Never log financial information
- **Error States**: Clear messaging for financial errors

### Financial Calculation Rules
1. **Always use Decimal type** for money
2. **Round only for display**, never in calculations
3. **Test edge cases**: negative balances, zero amounts, large numbers
4. **Document formulas** in code comments
5. **Validate inputs** before calculations

---

## 🚀 Getting Started

### Backend Development
```bash
cd backend/
pnpm install
cp env.example .env
# Configure DATABASE_URL, OPENAI_API_KEY, JWT secrets
pnpm run db:push
pnpm run dev
```

**Key Environment Variables**:
- `DATABASE_URL` - PostgreSQL connection
- `JWT_SECRET` - JWT signing key
- `JWT_REFRESH_SECRET` - Refresh token key
- `OPENAI_API_KEY` - For AI insights
- `PORT` - API port (default 3001)

**Available Scripts**:
- `pnpm run dev` - Start dev server with watch
- `pnpm run build` - Build for production
- `pnpm run test` - Run tests
- `pnpm run lint` - Run linter
- `pnpm run db:push` - Push schema changes
- `pnpm run db:studio` - Open Prisma Studio
- `pnpm run db:seed` - Seed database

### Frontend Development
```bash
cd frontend/
npm install
npm run dev
```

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
- **Unit tests**: Every calculation function
- **Integration tests**: Transaction flows, envelope operations
- **Financial accuracy tests**: Test with real-world scenarios
- **Edge cases**: Negative balances, zero values, large amounts
- **Coverage target**: ≥80% overall, **100% for financial calculations**

### Frontend Tests
- **Component tests**: Especially financial displays
- **User flow tests**: Transaction entry, envelope management
- **Validation tests**: Form inputs with financial data
- **Coverage target**: ≥70%

---

## 💰 Financial Data Best Practices

### Money Storage
```typescript
// ✅ Good - Use Decimal
import { Decimal } from '@prisma/client/runtime';
const balance = new Decimal('1234.56');

// ❌ Bad - Never use Float
const balance = 1234.56; // Floating point errors!
```

### Money Display
```typescript
// ✅ Good - Format for display
const formatted = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
}).format(balance.toNumber());

// Show: $1,234.56
```

### Money Calculations
```typescript
// ✅ Good - Keep as Decimal throughout
const total = balance.plus(income).minus(expenses);

// ❌ Bad - Don't convert to number during calculation
const total = balance.toNumber() + income.toNumber(); // Risk of errors!
```

---

## 🙏 Spiritual Finance Principles

Money Shepherd integrates spiritual wisdom with financial management:

1. **Stewardship over Ownership** - You manage resources, not own them
2. **Faith-based Budgeting** - Trust in provision while being responsible
3. **Generosity Built-in** - Encourage giving and sharing
4. **Values-aligned Spending** - Track spending against spiritual values
5. **Peace over Profit** - Financial peace is the goal, not maximum returns

**Tone Guidelines**:
- Encouraging, not judgmental
- Wisdom-based, not religious
- Supportive, not preachy
- Practical with spiritual context

---

## 🔧 Common Tasks

### Adding a Financial Feature
1. **Prototype calculation logic** in `prototype/`
2. **Test with real-world scenarios** 
3. **Document formulas and assumptions**
4. **Build production version** with full tests
5. **Extra review for financial accuracy**
6. **Archive prototype with insights**

### AI Insights Development
1. **Prototype prompt engineering** in `prototype/`
2. **Test with sample financial data** (anonymized)
3. **Validate insights are helpful and accurate**
4. **Build production integration**
5. **Monitor AI costs and usage**

---

## 📊 API Integration

### Backend ↔ Frontend
- Backend: `localhost:3001` (configurable)
- Frontend API client: Well-typed TypeScript
- All endpoints return consistent error format
- Financial data always includes currency metadata

---

## 🎯 Quality Checklist

Before merging to main:

**Backend**:
- [ ] All tests pass (including financial calculations)
- [ ] No floating point numbers used for money
- [ ] Decimal types used correctly
- [ ] Linting passes
- [ ] No TypeScript errors
- [ ] API documented
- [ ] Financial formulas documented

**Frontend**:
- [ ] All tests pass
- [ ] Currency formatted correctly
- [ ] No sensitive data in logs
- [ ] Error states clear
- [ ] Accessibility checked
- [ ] Mobile responsive

---

## 🕐 Timezone Convention

All timestamps use **America/Chicago (Tulsa, Oklahoma)**.

---

## 💡 Philosophy

1. **Prototype financial logic carefully** - Money requires precision
2. **Build with trust in mind** - Users trust us with sensitive data
3. **Document everything** - Financial calculations need clear documentation
4. **Test rigorously** - Financial bugs are unacceptable

---

**Money Shepherd**: Guiding financial stewardship with spiritual wisdom.

