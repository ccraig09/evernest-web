# EverNest Setup & Development TODO

## Phase 1: Initial Setup (Do These Now)

### Step 1: Navigate to Project

```bash
cd ~/Development/the-lab/projects/evernest
```

### Step 2: Clean Install Dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

### Step 3: Set Up Database (Neon - Free)

1. Go to https://neon.tech
2. Sign in with GitHub
3. Create new project called "evernest"
4. Copy the **connection string** (looks like `postgresql://neondb_owner:xxx@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require`)

### Step 4: Get Gemini API Key

1. Go to https://aistudio.google.com/apikey
2. Click "Create API Key"
3. Copy the key

### Step 5: Generate Auth Secret

```bash
openssl rand -base64 32
```

Copy the output.

### Step 6: Configure Environment

Edit the `.env` file with your real values:

```bash
# Edit .env file
nano .env
# OR
code .env
```

Replace the placeholders:

```env
DATABASE_URL="postgresql://YOUR_NEON_CONNECTION_STRING_HERE"
AUTH_SECRET="YOUR_GENERATED_SECRET_HERE"
GEMINI_API_KEY="YOUR_GEMINI_KEY_HERE"
```

### Step 7: Generate Prisma Client

```bash
npx prisma generate
```

### Step 8: Push Schema to Database

```bash
npx prisma db push
```

### Step 9: Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

---

## Phase 2: Test the App

- [ ] Visit landing page (`/`)
- [ ] Click "Get Started" → sign up with any email/password
- [ ] Generate a story with:
  - [ ] Two parent names
  - [ ] Baby nickname
  - [ ] Different themes
  - [ ] Different lengths
- [ ] Check story appears in Library (`/app/library`)
- [ ] Toggle favorite on a story
- [ ] Delete a story
- [ ] Try dark mode in Settings
- [ ] Generate same config twice → should show "duplicate" message

---

## Phase 3: Future Enhancements

### High Priority (v1.1)

- [ ] **Proper Auth**: Replace demo credentials provider with email verification
  - Add email provider (Resend, SendGrid, or Mailgun)
  - Add password hashing with bcrypt
  - Add "forgot password" flow
- [ ] **Rate Limiting**: Prevent API abuse
  - Add rate limiter middleware (e.g., `@upstash/ratelimit`)
  - Limit to ~10 stories/hour per user
- [ ] **Error Handling**: Better user-facing errors
  - Toast notifications for API failures
  - Retry logic for Gemini timeouts

### Medium Priority (v1.2)

- [ ] **User Profiles**: Allow multiple baby profiles per account
  - UI to switch between profiles
  - Profile-specific story history
- [ ] **Onboarding Flow**: First-time user setup wizard
  - Similar to prototype's step-by-step onboarding
  - Save preferences to UserProfile
- [ ] **Story Sharing**: Share stories with family
  - Generate shareable links
  - Optional: email story to grandparents

### Nice to Have (v2.0)

- [ ] **Audio/TTS**: Read stories aloud
  - Integrate Google Cloud TTS or ElevenLabs
  - Play button on story view
  - Background audio player
- [ ] **Custom Themes**: User-suggested themes
  - "Suggest a theme" input
  - Admin approval workflow (or AI moderation)
- [ ] **Analytics**: Track popular themes/lengths
  - Simple dashboard for insights
  - Help improve AI prompts
- [ ] **Mobile App**: React Native version
  - Share codebase where possible
  - Push notifications for "bedtime story reminder"
- [ ] **Subscription Tier**: Premium features
  - Unlimited stories (free tier: 5/month)
  - Audio generation
  - Priority AI generation

---

## Troubleshooting

### Prisma Generate Fails

```bash
# Make sure you have the right packages
npm install @prisma/adapter-neon dotenv

# Then generate
npx prisma generate
```

### Database Connection Fails

- Check DATABASE_URL format: `postgresql://USER:PASS@HOST/DBNAME?sslmode=require`
- For Neon: Make sure you're using the connection string from the dashboard
- The `?sslmode=require` part is important!

### "Could not resolve @prisma/client"

```bash
rm -rf node_modules package-lock.json
npm install
npx prisma generate
```

### Auth Not Working

- Make sure AUTH_SECRET is set (not the placeholder)
- Check AUTH_URL matches your dev server (http://localhost:3000)

### Gemini API Errors

- Verify GEMINI_API_KEY is correct
- Check you haven't hit rate limits
- Try `gemini-2.0-flash` if `gemini-2.5-flash` isn't available

---

## Quick Reference

| Command                  | Description         |
| ------------------------ | ------------------- |
| `npm run dev`            | Start dev server    |
| `npm run build`          | Production build    |
| `npm run lint`           | Run ESLint          |
| `npm run test`           | Run Jest tests      |
| `npx prisma studio`      | Open database GUI   |
| `npx prisma db push`     | Push schema changes |
| `npx prisma migrate dev` | Create migration    |
| `npx prisma generate`    | Regenerate client   |

---

## Files You'll Edit Most

| File                     | Purpose               |
| ------------------------ | --------------------- |
| `.env`                   | Environment variables |
| `prisma/schema.prisma`   | Database schema       |
| `src/lib/types.ts`       | Add new types/enums   |
| `src/lib/gemini.ts`      | Modify AI prompts     |
| `src/app/(app)/page.tsx` | Story generation UI   |
| `src/app/globals.css`    | Theme/colors          |
