<div align="center">

# 🎓 CampusAI

### AI-Powered Smart College Management System

*One Platform. Infinite Possibilities.*

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start%20%2F%20Router%20%2F%20Query-FF4154?logo=react-query&logoColor=white)](https://tanstack.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare%20Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](#-license)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Roadmap](#-roadmap)

</div>

---

## 📖 About

**CampusAI** is a unified student platform built to replace the 5+ fragmented tools (attendance apps, notice boards, note-sharing groups, placement prep sites) that students typically juggle. It centralizes attendance, academics, notes, and campus life into one modern, role-aware dashboard for **students** and **teachers**.

This repo contains the **frontend application** — a React + TanStack Start app using Supabase as its backend-as-a-service for authentication and data.

> 📝 **Status note:** This is an actively evolving prototype. Several modules (AI chat, notes summarizer, analytics, marketplace, resume analyzer, timetable) currently ship with polished UI and sample data while their live data/AI wiring is in progress — see [Features](#-features) below for what's live today vs. what's on the roadmap.

---

## ✨ Features

### ✅ Live (connected to Supabase)

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password sign-up & login, Google & GitHub OAuth, email verification, forgot/reset password flows |
| 👤 **Profile Management** | Student & teacher profile pages with editable details |
| 🧑‍🏫 **Role-Based Views** | Separate dashboards and navigation for students vs. teachers |
| 📊 **Dashboard** | Real-time overview pulling live data from the database |
| ✅ **Attendance** | Attendance records tracked and read from Supabase |

### 🚧 UI Prototype (built, sample data — wiring in progress)

| Feature | Description |
|---|---|
| 🤖 **AI Study Assistant** | Chat interface for Q&A, topic explanations, and study help |
| 📄 **Notes Hub & Summarizer** | Upload notes, auto-generate summaries & quiz questions |
| 📈 **Analytics** | Visual breakdown of performance and attendance trends |
| 💼 **Placement / Resume Tools** | Resume scoring and improvement suggestions |
| 🛒 **Marketplace** | Peer-to-peer listings for books, gadgets, etc. |
| 🗓️ **Timetable** | Class schedule view |
| 📣 **Events & Notifications** | Campus events feed and notification center |
| 📝 **Complaints** | Student grievance submission |
| 🧑‍🏫 **Teacher Tools** | Attendance marking & notes upload (teacher-side UI) |

---

## 🛠 Tech Stack

```mermaid
flowchart LR
    A[React 19 + TanStack Start/Router] -->|REST/SDK calls| B[Supabase]
    B --> C[(Postgres DB)]
    B --> D[Auth: Email + OAuth]
    A -->|Deployed via| E[Cloudflare Workers]
    A --> F[Tailwind CSS v4 + Radix UI / shadcn]
    A --> G[Framer Motion · Recharts · React Hook Form + Zod]
```

| Layer | Technologies |
|---|---|
| **Frontend Framework** | React 19, TanStack Start, TanStack Router, TanStack Query |
| **Styling / UI** | Tailwind CSS v4, Radix UI primitives (shadcn/ui pattern), Framer Motion, Lucide Icons |
| **Forms & Validation** | React Hook Form, Zod |
| **Data Viz** | Recharts |
| **Backend-as-a-Service** | Supabase (Auth + Postgres) |
| **Build Tooling** | Vite, Bun, TypeScript, ESLint, Prettier |
| **Deployment** | Cloudflare Workers (via Wrangler) |

---

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (or Node.js 18+) installed
- A free [Supabase](https://supabase.com/) project (for `URL` + `anon key`)

### Installation

```bash
# Clone the repo
git clone https://github.com/Aadhya9405/CampusAI.git
cd CampusAI

# Install dependencies
bun install   # or npm install

# Set up environment variables
cp .env.example .env   # then fill in your Supabase credentials
```

### Environment Variables

Create a `.env` file in the root with:

```env
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> ⚠️ Don't commit your real `.env` file — add it to `.gitignore` and share an `.env.example` with placeholder values instead.

### Run Locally

```bash
bun run dev      # starts the Vite dev server
```

### Build & Preview

```bash
bun run build
bun run preview
```

### Deploy (Cloudflare Workers)

```bash
npx wrangler deploy
```

---

## 📁 Project Structure

```
CampusAI/
├── src/
│   ├── routes/        # File-based routes (TanStack Router) — one file per page
│   ├── components/    # Shared UI components (app-layout, ui-kit, shadcn ui/)
│   ├── hooks/         # Custom React hooks (e.g. useAuth)
│   ├── lib/           # Supabase client, utils, error handling
│   ├── server.ts      # Cloudflare Worker fetch entrypoint
│   ├── start.ts       # TanStack Start server config & middleware
│   └── styles.css     # Global Tailwind styles
├── wrangler.jsonc      # Cloudflare deployment config
├── vite.config.ts
└── package.json
```

---

## 🗺 Roadmap

- [ ] Wire AI Study Assistant to a live LLM (OpenAI / Gemini API)
- [ ] Connect Notes Summarizer to real PDF parsing + AI summarization
- [ ] Hook Analytics dashboard to live attendance/performance data
- [ ] Build out Resume Analyzer scoring logic
- [ ] Wire Marketplace, Events, Notifications, Complaints to Supabase tables
- [ ] Teacher-side attendance marking & notes upload — connect to DB
- [ ] Mobile-responsive polish pass
- [ ] CI/CD pipeline for automated deploys

---

## 👥 Team

| Name | Enrollment No. |
|---|---|
| Adhya Patel | 2303031050003 |
| Dhara Patel | 2303031080223 |
| Diya Gor | 2303031241597 |
| Adityakumar Singh | 2303031050035 |
| Madhav Sen | 2303051051127 |

---

## 📄 License

This project is licensed under the MIT License.

<div align="center">

**Full Stack Development · AI Integration · Real-world Impact**

</div>
