# Md. Shahin Bashar — Portfolio

Personal portfolio of [Md. Shahin Bashar](https://github.com/shahinbashar), Senior Software Engineer I at Brain Station 23 PLC. Built with Next.js 16, TypeScript, and Tailwind CSS v4. Deployed on Vercel.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Hosting**: Vercel

## Develop

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
npm start
```

## Project structure

```
src/
  app/           Next.js App Router (layout, page, globals)
  components/    Section components (Hero, About, Skills, …)
  lib/data.ts    Single source of truth for CV content
```

To update content (projects, experience, skills), edit `src/lib/data.ts`.

## Deployment

Push to `main` — Vercel auto-deploys.

## Branches

- `main` — portfolio site (this codebase)
- `legacy-android` — original Android `jugreenbus` project preserved
- Older CV `README.md` content lives in git history (pre-portfolio commits)
