# Credible Impact Communication

Monorepo starter for the Credible Impact Communication MVP.

## Included
- `apps/frontend` — Next.js frontend starter
- `apps/backend` — NestJS backend starter
- `packages/shared` — shared types and constants
- `prisma` — initial Prisma schema
- `docs` — implementation notes

## Status
This is a GitHub-ready MVP starter repository, not a fully production-complete deployment.

## Quick start
```bash
npm install
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env.local
npm run prisma:generate
npm run dev:backend
npm run dev:frontend
```
