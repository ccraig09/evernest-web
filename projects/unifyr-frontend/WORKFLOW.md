# Unifyr Frontend Development Workflow

This is the standalone frontend repository for Unifyr. You can work here directly without needing to interact with the `the-lab` monorepo.

## Quick Start

```bash
# Clone this repo (if starting fresh)
git clone https://github.com/ccraig09/unifyr-frontend.git
cd unifyr-frontend

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your configuration

# Start development server
npm run dev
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
   git subtree pull --prefix=projects/unifyr/frontend unifyr-frontend main --squash
   git commit -m "chore: sync frontend from standalone repo"
   git push origin master
   ```

See `the-lab/projects/unifyr/WORKFLOW.md` for more details on the monorepo integration.

## Repository Structure

- `src/app/` - Next.js app router pages and layouts
- `src/components/` - React components
- `src/features/` - Feature-based modules
- `src/lib/` - Utility functions and configurations
- `public/` - Static assets

## Additional Resources

- See `README.md` for setup instructions
- See `docs/` for documentation and flows
