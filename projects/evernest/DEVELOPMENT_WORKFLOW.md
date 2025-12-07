# EverNest Development Workflow

> **This project is part of the-lab workspace but is fully self-contained**  
> All workflow documentation is included here - no need to reference parent folders.

---

## 📁 Project Structure

```
evernest/
├── src/              Production Next.js app (full-stack)
├── prisma/           Database schema
├── docs/             Project documentation
└── prototype/        Feature experiments and UI iterations
```

---

## 🎯 Two Development Modes

### **PROJECTS MODE** (src/)

**Purpose**: Production-ready AI storytelling app for expectant parents

**Rules**:
- ✅ Strict TypeScript (no `any`)
- ✅ Full test coverage required
- ✅ Linting must pass (`npm run lint`)
- ✅ Code reviews before merge
- ✅ Complete documentation
- ✅ AI content must be safe and appropriate

**Tech Stack**:
- **Framework**: Next.js 16 (App Router) with Turbopack
- **Language**: TypeScript 5.9
- **Database**: PostgreSQL via Prisma ORM (Neon adapter)
- **Auth**: Auth.js (NextAuth v5) with Google provider
- **AI**: Google Gemini API for story generation
- **Styling**: Tailwind CSS 4
- **UI**: shadcn/ui (Radix primitives)
- **Testing**: Jest + React Testing Library

**When to use**: Building features for production deployment

---

### **WORKSHOP MODE** (prototype/)

**Purpose**: Fast experimentation, story prompt testing, UI iteration

**Rules**:
- 🚀 Speed over perfection
- 🚀 Break things, learn fast
- 🚀 No tests required
- 🚀 No linting required
- 🚀 `any` types are fine
- 🚀 Disposable code
- 🚀 Document learnings, especially what makes good stories

**When to use**: 
- Testing new story prompts
- Experimenting with AI parameters
- Validating theme ideas
- UI/UX for story generation flow
- Audio/narration experiments

---

## 🔄 Feature Development Flow

### Step 1: Prototype in `prototype/`
```bash
cd prototype/
mkdir new-story-theme-experiment
# Build quickly, test story generation, gather feedback from expectant parents
```

**Goals**:
- Validate story quality and tone
- Test AI prompt effectiveness
- Ensure stories are calming and appropriate
- Document what makes a good prenatal story

### Step 2: Review & Decide
- Are the stories high quality?
- Is the tone calming and bonding-focused?
- Does it work across different parent configurations?
- Is it worth building for production?

### Step 3: Build for Production
```bash
cd src/
# Implement feature following production standards
# Extra care for AI safety and content appropriateness
```

**Requirements**:
- TypeScript strict mode
- Unit tests (≥80% coverage)
- AI content safety checks
- Proper error handling
- Loading states for AI generation
- Accessibility (WCAG 2.1 AA)
- Documentation of prompts

### Step 4: Archive Prototype
```bash
cd prototype/
mv new-story-theme-experiment archive/
# Document learnings about story quality and user feedback
```

---

## 📋 Project-Specific Standards

### Application Standards
- **Authentication**: NextAuth v5 with Google OAuth
- **Database**: Prisma with Neon serverless PostgreSQL
- **AI Safety**: Content filtering and validation
- **Story Quality**: Calming, bonding-focused, appropriate
- **User Privacy**: Stories are private by default
- **Testing**: Jest for unit/integration tests

### Code Organization
```
src/
├── app/
│   ├── (app)/          Authenticated routes (generation, library, settings)
│   ├── api/            API routes (auth, stories)
│   ├── auth/           Auth pages
│   └── page.tsx        Landing page
├── components/
│   ├── layout/         App shell and navigation
│   ├── providers/      Theme and context providers
│   └── ui/             shadcn/ui components
├── lib/
│   ├── auth.ts         Auth.js configuration
│   ├── db.ts           Prisma client
│   ├── gemini.ts       Gemini AI service
│   └── utils.ts        Utility functions
└── server/
    ├── story-service.ts Business logic for stories
    └── utils.ts         Server-only utilities
```

---

## 🚀 Getting Started

### Development Setup
```bash
npm install
cp env.example .env.local
# Configure environment variables (see below)
npm run db:push
npm run dev
```

**Required Environment Variables**:
```env
# Database
DATABASE_URL="postgresql://..."  # Neon connection string

# Auth.js
AUTH_SECRET="..."                # Generate: openssl rand -base64 32
AUTH_URL="http://localhost:3000"
AUTH_GOOGLE_ID="..."            # Google OAuth client ID
AUTH_GOOGLE_SECRET="..."        # Google OAuth client secret

# AI (at least one required)
GEMINI_API_KEY="..."            # Preferred - Google Gemini API
OPENAI_API_KEY="..."            # Alternative - OpenAI API
```

**Available Scripts**:
- `npm run dev` - Start dev server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run Jest tests
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Prisma Studio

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

### Application Tests
- **Component tests**: UI components and forms
- **Service tests**: Story generation logic
- **API tests**: Story CRUD operations
- **AI tests**: Mock Gemini responses
- **User flow tests**: Story generation → Save → Library
- **Coverage target**: ≥80%

### Story Quality Tests
- Test with real parent scenarios
- Validate tone is calming
- Check for inappropriate content
- Ensure names are used correctly
- Verify length matches selection

---

## 🤖 AI Story Generation Best Practices

### Prompt Engineering
```typescript
// ✅ Good - Structured, clear instructions
const prompt = `
Create a calming prenatal bedtime story.
Characters: ${parent1Name}, ${parent2Name}, baby ${babyNickname}
Theme: ${theme}
Length: ~${wordCount} words
Tone: Gentle, bonding, calming
Include: Sensory details, rhythm, love
`;
```

### Content Safety
- Filter inappropriate content
- Validate story structure
- Check length constraints
- Ensure all names are included
- Verify tone is appropriate

### AI Parameters
- **Temperature**: 0.7 (creative but consistent)
- **Max tokens**: Based on selected length
- **Top-p**: 0.9
- **Stop sequences**: Natural story endings

---

## 📖 Story Quality Standards

### Required Elements
1. **Calming tone** - Gentle, soothing language
2. **Bonding focus** - Parent-baby connection
3. **Sensory details** - Colors, textures, sounds
4. **Rhythm** - Read-aloud friendly
5. **Positive messaging** - Love, safety, anticipation

### Story Lengths
- Quick: ~300 words (~2 min)
- Short: ~400 words (~2-3 min)
- Standard: ~600 words (~4 min)
- Long: ~800 words (~5-6 min)

### Themes
- Colors & Shapes
- Love & Bonding
- Nature & Calm
- Spiritual & Light
- Rhythm & Sound
- Family Legacy
- Discipline & Values
- Surprise Me (AI chooses)

### Faith Preferences
- **Faith-based**: Religious references appropriate
- **Spiritual**: Universal spiritual concepts
- **Non-religious**: Secular tone

---

## 🎨 Design System

EverNest uses a warm, calming palette:
- **Primary**: Sage green (`#627562`) - calm, nurturing
- **Background**: Warm cream (`#fdfcfa`) / Cozy dark (`#1c1a18`)
- **Typography**: DM Sans (UI) + Lora (story content)
- **Borders**: Soft warm stone tones

---

## 🔧 Common Tasks

### Adding a New Theme
1. **Prototype theme stories** in `prototype/theme-experiments/`
2. **Test with real expectant parents**
3. **Refine prompts based on feedback**
4. **Add to production** theme constants
5. **Update documentation**

### Improving Story Quality
1. **Analyze user feedback** on existing stories
2. **Prototype improved prompts** in `prototype/`
3. **A/B test different approaches**
4. **Measure: saves, favorites, regenerations**
5. **Roll out improvements incrementally**

### Testing AI Changes
1. **Never test directly in production**
2. **Prototype in** `prototype/ai-experiments/`
3. **Generate 50+ stories** with new prompts
4. **Review quality manually**
5. **Monitor token usage and costs**

---

## 📊 User Data Best Practices

### Privacy
- Stories are private by default
- No sharing without explicit permission
- Names and personal info never logged
- AI requests don't store personal data

### Data Storage
```typescript
// Story model includes:
- userId (owner)
- parent1Name, parent2Name (encrypted)
- babyNickname (encrypted)
- theme, length, faithTone
- content (the generated story)
- isFavorite (boolean)
- createdAt, updatedAt
```

---

## 🎯 Quality Checklist

Before merging to main:

- [ ] All tests pass
- [ ] Linting passes
- [ ] No TypeScript errors
- [ ] AI content safety validated
- [ ] Story quality reviewed
- [ ] User privacy protected
- [ ] Error states handled
- [ ] Loading states smooth
- [ ] Mobile responsive
- [ ] Accessibility checked

---

## 🕐 Timezone Convention

All timestamps use **America/Chicago (Tulsa, Oklahoma)**.

---

## 🔗 Related Documentation

**In this project**:
- `docs/architecture.md` - Technical architecture
- `SETUP_TODO.md` - Detailed setup guide
- `README.md` - Project overview (in root)

**In the-lab root** (if needed):
- `shared/agent-tools/ENGINEERING_STANDARDS.md`

---

## 💡 Philosophy

1. **Prototype story prompts extensively** - Quality requires iteration
2. **Prioritize parent wellbeing** - Calming, bonding experiences
3. **Respect privacy** - Handle personal data with care
4. **Test with real users** - Expectant parents know what works

---

**EverNest**: Creating gentle bedtime rituals for expectant families, one story at a time.

