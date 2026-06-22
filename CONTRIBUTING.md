# Contributing to HOXBOX

## Branching Strategy
- `main` — production, always deployable
- `develop` — integration branch
- `feature/*` — new features
- `fix/*` — bug fixes
- `release/*` — release preparation

## Code Standards
- TypeScript strict mode everywhere
- ESLint + Prettier enforced
- Conventional Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`
- No `console.log` in server code (use `logger`)
- All API endpoints must have Zod validation
- All new routes must be documented in openapi.yaml

## Pull Request Process
1. Branch from `develop`
2. Write clean, typed TypeScript
3. Ensure `typecheck` passes
4. Update openapi.yaml if API changed
5. Request review from 2 engineers
6. Squash merge to `develop`

## Commit Examples
```
feat(auth): add email verification flow
fix(backend): handle Redis connection timeout
docs(api): update rate limit documentation
refactor(dashboard): extract WorldBadge component
chore(deps): bump express to 5.0.1
```
