# Unifyr Backend Development Workflow

This is the standalone backend repository for Unifyr. You can work here directly without needing to interact with the `the-lab` monorepo.

## Quick Start

```bash
# Clone this repo (if starting fresh)
git clone https://github.com/ccraig09/unifyr-backend.git
cd unifyr-backend

# Install dependencies
npm install  # or pnpm install

# Set up environment
cp env.example .env
# Edit .env with your configuration

# Run database migrations
npx prisma migrate dev

# Start development server
npm run start:dev
```

## Development Workflow

1. **Create a feature branch:**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** and commit:

   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

3. **Push and create PR:**
   ```bash
   git push origin feature/your-feature-name
   # Create PR on GitHub: feature/your-feature-name -> main
   ```

## Syncing with the-lab Monorepo

When you want to sync your changes into the `the-lab` monorepo:

1. **Ensure your changes are pushed to this repo:**

   ```bash
   git push origin main
   ```

2. **In the-lab repo, pull the subtree:**
   ```bash
   cd /Users/carloscraig/Development/the-lab
   git subtree pull --prefix=projects/unifyr/backend unifyr-backend main --squash
   git commit -m "chore: sync backend from standalone repo"
   git push origin master
   ```

See `the-lab/projects/unifyr/WORKFLOW.md` for more details on the monorepo integration.

## Repository Structure

- `src/` - Source code
- `prisma/` - Database schema and migrations
- `tests/` - Test files
- `.github/workflows/` - CI/CD workflows

## Additional Resources

- See `README.md` for setup instructions
- See `GIT_WORKFLOW.md` for branching strategy
- See `POSTMAN_TESTING_GUIDE.md` for API testing
