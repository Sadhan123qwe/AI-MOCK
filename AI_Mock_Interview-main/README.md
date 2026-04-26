<div align="center">

# 🧠 Landr — AI-Powered Job Prep Platform

**Land your dream job with AI-powered interview practice, resume analysis, and technical question prep.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwind-css)](https://tailwindcss.com)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6c47ff?logo=clerk)](https://clerk.com)
[![Drizzle ORM](https://img.shields.io/badge/ORM-Drizzle-C5F74F?logo=drizzle)](https://orm.drizzle.team)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Demo](#) · [Report Bug](issues) · [Request Feature](issues)

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎙️ **AI Interview Practice** | Real-time voice interviews powered by Hume AI with adaptive follow-up questions |
| 📄 **Resume Analysis** | AI scoring against ATS compatibility, keyword matching and actionable suggestions |
| 🧩 **Technical Question Bank** | Curated coding challenges with AI-powered hints and step-by-step explanations |
| 🔐 **Auth & Billing** | Full authentication and subscription management via Clerk |
| 🛡️ **Bot Protection** | Rate limiting and bot detection via Arcjet |
| 🌙 **Dark / Light Mode** | Theme switching with `next-themes` |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 15](https://nextjs.org) (App Router, Server Components) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4, Radix UI, shadcn/ui |
| **Database** | PostgreSQL (Supabase / Neon) |
| **ORM** | Drizzle ORM |
| **Auth** | Clerk |
| **AI — LLM** | Google Gemini (`@ai-sdk/google`) |
| **AI — Voice** | Hume AI (`@humeai/voice-react`) |
| **Validation** | Zod |
| **Security** | Arcjet |
| **Deployment** | Vercel (recommended) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 10.x (or pnpm / yarn)
- **PostgreSQL** database (local Docker or cloud — see below)
- API keys: Clerk, Google Gemini, Hume AI, Arcjet

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-mock-interview.git
cd ai-mock-interview
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env
```

> ⚠️ **Never commit your `.env` file.** It is already listed in `.gitignore`.

#### Required Variables

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | [Clerk Dashboard](https://dashboard.clerk.com) |
| `CLERK_SECRET_KEY` | [Clerk Dashboard](https://dashboard.clerk.com) |
| `DATABASE_URL` | Supabase / Neon / local Postgres |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/app/apikey) |
| `HUME_API_KEY` | [Hume AI Console](https://hume.ai) |
| `HUME_SECRET_KEY` | [Hume AI Console](https://hume.ai) |
| `NEXT_PUBLIC_HUME_CONFIG_ID` | [Hume AI Console](https://hume.ai) |
| `ARCJET_KEY` | [Arcjet Dashboard](https://arcjet.com) |

---

### 4. Set Up the Database

**Option A — Local Docker (recommended for dev)**

```bash
docker-compose up -d
```

This starts a PostgreSQL 17 container with the credentials from your `.env`.

**Option B — Cloud (Supabase / Neon)**

Set `DATABASE_URL` in your `.env` to the connection string provided by your cloud provider.

---

### 5. Push the Database Schema

```bash
npm run db:push
```

For production, use migrations:

```bash
npm run db:generate
npm run db:migrate
```

---

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/
│   │   ├── ai/             # AI routes (questions, feedback, resume)
│   │   └── webhooks/clerk/ # Clerk webhook handler
│   ├── app/                # Protected app pages (dashboard)
│   │   └── job-infos/      # Job info, interviews, questions, resume
│   ├── onboarding/         # New user onboarding flow
│   └── sign-in/            # Auth pages
├── components/             # Shared UI components (shadcn/ui + custom)
├── data/env/               # Type-safe environment variable access (t3-env)
├── drizzle/
│   ├── schema/             # Database schema definitions
│   └── migrations/         # SQL migration files
├── features/               # Feature modules (interviews, jobInfos, questions...)
├── lib/                    # Shared utilities
└── services/
    ├── ai/                 # Gemini AI service (questions, interviews, resumes)
    ├── clerk/              # Auth helpers & components
    └── hume/               # Hume voice AI integration
```

---

## ☁️ Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add all environment variables from `.env.example` in the Vercel dashboard.
4. Deploy — Vercel auto-detects Next.js.

> **Node.js version:** Set to **20.x** in your Vercel project settings to ensure compatibility.

### Deploy to Other Platforms

Any Node.js-capable platform (Railway, Render, Fly.io) works. Run:

```bash
npm run build
npm run start
```

Make sure all environment variables are set in your platform's dashboard.

---

## 🗄️ Database Management

| Command | Description |
|---|---|
| `npm run db:push` | Push schema changes directly (dev only) |
| `npm run db:generate` | Generate SQL migration files |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio (visual DB browser) |

---

## 🔒 Security Notes

- All API routes are protected by Clerk middleware (`src/middleware.ts`)
- Rate limiting on sensitive routes via Arcjet
- Environment variables are validated at build time with `@t3-oss/env-nextjs` — the app will **fail fast** if required variables are missing

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feat/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ using Next.js 15, Gemini AI & Hume AI

</div>
