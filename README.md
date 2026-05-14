# Md. Shahin Bashar — Portfolio

Personal portfolio + knowledge-sharing site of [Md. Shahin Bashar](https://github.com/sbiitju), Senior Software Engineer I at Brain Station 23 PLC. Built with Next.js 16, Prisma, Supabase Postgres, NextAuth, Vercel Blob, and Tailwind CSS v4.

## Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **DB**: Supabase Postgres via Prisma
- **Auth**: NextAuth v5 (Credentials, single admin)
- **Storage**: Vercel Blob
- **Editor**: `@uiw/react-md-editor` (Markdown) + `react-markdown` rendering
- **Hosting**: Vercel

## Features

- Public site: hero, about, skills, experience, projects, posts teaser, GitHub activity, achievements, contact
- Blog at `/blog` with filters for Blog / Article / Thought
- Post detail at `/blog/[slug]` with GFM + syntax highlighting
- Admin dashboard at `/admin` (login at `/admin/login`)
- CRUD: Posts, Projects, Profile (singleton), Media uploads
- GitHub activity widget (10-min cache)

## Setup

### 1. Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. Project Settings → Database → **Connection string**.
3. Copy the **Connection pooling** string (port 6543) as `DATABASE_URL`.
4. Copy the **Direct connection** string (port 5432) as `DIRECT_URL`.

### 2. Vercel Blob

1. In Vercel dashboard → Storage → create a **Blob** store.
2. Create a Read & Write token → set as `BLOB_READ_WRITE_TOKEN`.

### 3. Env

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
openssl rand -base64 32   # paste output as AUTH_SECRET
```

### 4. Install + migrate + seed

```bash
npm install
npx prisma migrate deploy   # apply schema to Supabase
npm run db:seed             # creates admin user + initial profile
```

The seed uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your env.

### 5. Run

```bash
npm run dev
```

Open <http://localhost:3000>. Visit `/admin/login` and sign in.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push to GitHub.
2. Import the repo in Vercel.
3. Set the env vars from `.env.example` in Project Settings → Environment Variables.
4. First deploy: in Vercel build settings the `build` command runs `prisma generate && next build`. To run the initial migration on the production DB, run `npm run db:deploy` locally against the production `DIRECT_URL`, **or** add a post-build step. Run `npm run db:seed` once locally against the production URL to create your admin user.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build (`prisma generate` + `next build`) |
| `npm run db:migrate` | Create + apply dev migration |
| `npm run db:deploy` | Apply migrations (CI / prod) |
| `npm run db:push` | Push schema without migration (dev only) |
| `npm run db:seed` | Seed admin user + base profile |
| `npm run db:studio` | Prisma Studio (DB GUI) |

## Project layout

```
prisma/
  schema.prisma          DB schema (User, Profile, Post, Project, Media)
  seed.ts                Seeds admin + initial profile
src/
  app/
    page.tsx             Public home (composed sections)
    blog/                Public blog list + detail
    admin/               Dashboard (auth-gated by middleware)
      login/             Sign-in page
      posts/             Posts CRUD
      projects/          Projects CRUD
      profile/           Profile singleton editor
      media/             Media gallery + upload
    api/admin/upload/    Blob upload endpoint
    api/auth/[...nextauth]/  NextAuth handlers
  components/            Public sections + admin form components
  lib/
    prisma.ts            Prisma client singleton
    auth.ts              NextAuth config
    content.ts           Public data loaders (DB → typed props)
    github.ts            GitHub events fetcher (cached)
    data.ts              Static fallback content (used when DB empty)
  generated/prisma/      Generated Prisma client (gitignored)
middleware.ts            Route guard for /admin
```

## Branches

- `main` — portfolio site (this codebase)
- `legacy-android` — original Android `jugreenbus` project preserved
