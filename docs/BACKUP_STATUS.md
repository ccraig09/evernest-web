# Backup Status - 2025-12-06

## Safety Snapshots Created

### Full Repository Backup

- **Location**: `/Users/carloscraig/Development/the-lab-backup-2025-12-06/`
- **Created**: 2025-12-06
- **Contents**: Complete copy of `the-lab` including:
  - All projects (Unifyr, Money Shepherd, Evernest)
  - All workshop prototypes
  - Main monorepo source code
  - Configuration files, docs, shared tools

### Verification Status

✅ Backup verified complete
✅ Includes all project folders
✅ Includes all workshop folders
✅ Includes main source code

## Current Repository Structure (Before Cleanup)

### Projects

- `projects/evernest/` - Production Evernest app
- `projects/money-shepherd/backend/` - Money Shepherd backend
- `projects/money-shepherd/frontend/` - Money Shepherd frontend
- `projects/unifyr/backend/` - Unifyr backend (production)
- `projects/unifyr/frontend/` - Unifyr frontend (⚠️ contains nested workshop/projects)

### Workshop

- `workshop/evernest/` - Evernest prototypes
- `workshop/money-shepherd/` - Money Shepherd prototypes
- `workshop/unifyr/` - Unifyr prototypes
- `workshop/infinite-os/` - Infinite OS prototypes
- Other workshop projects...

### Known Confusion Points

1. **Nested structure in `projects/unifyr/frontend/`**:

   - Contains its own `workshop/` subdirectory
   - Contains its own `projects/` subdirectory
   - Contains `shared/`, `meta/`, `ops/`, `references/`
   - This creates overlap with top-level `workshop/` and `projects/`

2. **Standalone repo references**:
   - `projects/unifyr-backend/` - Only contains WORKFLOW.md (not a full repo)
   - `projects/unifyr-frontend/` - Only contains WORKFLOW.md (not a full repo)

## Recovery Instructions

If anything goes wrong during cleanup, restore from backup:

```bash
cd /Users/carloscraig/Development
rm -rf the-lab
cp -R the-lab-backup-2025-12-06 the-lab
cd the-lab
```

## Next Steps

- Phase 2: Inspect Unifyr structure and identify canonical sources
- Phase 3: Inventory other projects
- Phase 4: Simplify layout and remove nested confusion
