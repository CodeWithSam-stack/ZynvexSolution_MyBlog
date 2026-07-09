# MyBlog — A Personal Blog Platform

A full-stack personal blogging website built for the Zynvex Solutions internship capstone project. You can register an account, write and publish posts with cover images, organize them into categories, and let readers leave comments — all wrapped in a warm, editorial "notebook" design.

This README explains what the project is, how it's built, and exactly how to get it running on your own computer, step by step.

---

## What this project does

MyBlog is a real, working blog — not a demo. Once it's running, you can:

- **Create an account** and log in securely (passwords are hashed, never stored in plain text)
- **Write, edit, and delete posts**, with a title, summary, full content, category, and cover image
- **Save posts as drafts** or publish them straight away
- **Upload images** for post covers and your profile picture — they're saved right on your computer, no cloud account needed
- **Search and filter** posts by keyword and category, live as you type
- **Comment** on any published post (you must be logged in; you can only delete your own comments)
- **See your stats** on a personal dashboard — total posts, published vs. drafts, categories used
- **Switch between light and dark mode**, saved for next time you visit
- **Browse comfortably on any device** — phone, tablet, or desktop

---

## The tech stack (and why each piece was chosen)

This project intentionally uses a **simpler stack** than the original project brief (which used Supabase + PostgreSQL + cloud storage). That stack needs multiple external accounts and API keys before you can even run it once — great for a real production deployment, but a lot of friction while you're still learning. Everything below runs **entirely on your own computer**, with zero sign-ups required.

| Piece | What it's for | Why this choice |
|---|---|---|
| **Next.js 14** | The main framework — handles pages, routing, and the backend API, all in one project | The industry-standard React framework; one codebase instead of a separate frontend/backend |
| **TypeScript** | Adds type-checking to JavaScript | Catches mistakes while you type, before you even run the code |
| **Tailwind CSS** | Styling, using small utility classes | Fast to write, keeps the design consistent everywhere |
| **SQLite** (via Prisma) | The database — stores users, posts, categories, comments | It's just **one file** on your computer (`prisma/dev.db`). No server to install, no cloud account, no connection strings to get wrong |
| **Prisma ORM** | Lets you work with the database using normal TypeScript instead of raw SQL | Auto-generates a fully-typed client from `schema.prisma`, so mistakes get caught immediately |
| **bcryptjs** | Hashes passwords before storing them | Industry-standard password security |
| **jsonwebtoken (JWT)** | Creates the secure "you're logged in" token stored in a cookie | Simple, well-understood way to handle sessions |
| **Zod** | Defines validation rules for every form (email format, password length, etc.) | One set of rules shared by both the form and the server, so nothing slips through |
| **React Hook Form** | Manages form state, typing, and validation errors | Much less code than writing your own form logic by hand |
| **Zustand** | Small global state store, used for "who's logged in right now" | Simpler than Redux/Context for a project this size |
| **Local file storage** | Uploaded images are saved into `/public/uploads` | No cloud storage account needed — the image is just a file sitting in your project |

**In short: everything the original brief needed (accounts, posts, images, search, comments, a dashboard, dark mode, responsive design) is here — it's just built on tools that don't need any external sign-ups to run.**

---

## Before you start: what you need installed

You only need **one thing** installed on your computer:

- **Node.js** (version 18 or newer) — [download it here](https://nodejs.org). Choose the "LTS" version.

That's it. Everything else (the database, the styling tools, all libraries) gets installed automatically in the next step.

To check if Node is already installed, open a terminal (Command Prompt, PowerShell, or Terminal on Mac) and type:

```bash
node -v
```

If you see a version number like `v18.x.x` or higher, you're good to go. If you get an error, install Node.js first.

---

## Step-by-step setup

### 1. Unzip the project

Unzip this folder wherever you'd like to work on it, then open a terminal **inside that folder**.

> **Tip:** In most file explorers, you can right-click inside the folder and choose "Open in Terminal" or "Open PowerShell window here."

### 2. Install all dependencies

```bash
npm install
```

This downloads everything the project needs (Next.js, Prisma, Tailwind, etc.) into a `node_modules` folder. It can take a minute or two — that's normal.

### 3. Set up the database

The `.env` file is already included and pre-filled with working defaults, so you don't need to create or edit anything. Just run:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

- The first command generates Prisma's database client based on `schema.prisma`.
- The second command creates the actual SQLite database file (`prisma/dev.db`) with all the tables (users, posts, categories, comments) already set up.

You'll see Prisma ask you to confirm the migration name — the `--name init` flag already answers that for you, so it should run without stopping to ask anything.

### 4. Add some example content (optional but recommended)

```bash
npm run seed
```

This fills the empty database with a demo account and a handful of example posts, so the site looks alive the moment you open it instead of being completely empty. It prints out a demo login when it's done:

```
Email:    demo@myblog.com
Password: password123
```

Feel free to log in with that account to explore, or skip this step and register your own fresh account instead.

### 5. Run the project

```bash
npm run dev
```

Then open your browser to:

```
http://localhost:3000
```

That's it — your blog is running locally on your own computer.

---

## Everyday commands, once it's set up

You won't need to repeat the setup above every time. Once it's done once, starting the project again is just:

```bash
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site at `http://localhost:3000` (use this while working on it) |
| `npm run build` | Builds an optimized production version |
| `npm start` | Runs the production build (run `npm run build` first) |
| `npm run seed` | Adds example content again (safe to re-run, won't create duplicates) |
| `npx prisma studio` | Opens a visual browser for your database in a new tab — handy for peeking at your data |

---

## Project structure — where to find things

```
myblog/
├── app/                      All pages and API routes (Next.js "App Router")
│   ├── page.tsx               Homepage (post grid, search, category filters)
│   ├── login/, register/      Auth pages
│   ├── dashboard/             Your private dashboard + post editor
│   ├── post/[slug]/           Public post reading page + comments
│   ├── profile/                Edit your profile page
│   ├── about/                  About page
│   └── api/                    All backend logic (auth, posts, comments, uploads...)
├── components/                Reusable UI pieces (Navbar, PostCard, forms, etc.)
├── lib/                       Shared logic: database connection, auth helpers, validation rules
├── prisma/
│   ├── schema.prisma           Defines the database structure (the 4 tables)
│   ├── seed.js                 Fills the database with example content
│   └── dev.db                  The actual database file (created after step 3 above)
├── public/uploads/            Where uploaded images are physically stored
└── .env                        Configuration (already filled in, no editing needed)
```

**A good place to start exploring the code:**
1. `prisma/schema.prisma` — see the whole data model in one place
2. `app/api/posts/route.ts` — see how creating/listing posts actually works
3. `app/page.tsx` — see how the homepage pulls it all together

---

## Common issues and how to fix them

**"Cannot find module" or install errors**
Delete the `node_modules` folder and the `package-lock.json` file, then run `npm install` again.

**"Port 3000 is already in use"**
Something else is already running on that port. Either close it, or run `npm run dev -- -p 3001` to use a different port.

**Database errors after pulling changes / weird data issues**
You can safely reset the database and start fresh:
```bash
npx prisma migrate reset
npm run seed
```
This deletes all current data and recreates the tables from scratch — useful if something got into a broken state while you were experimenting.

**Uploaded images aren't showing up**
Make sure the `public/uploads` folder exists (it should already be there with a `.gitkeep` file inside it). If you deleted it by accident, just create an empty `public/uploads` folder again.

**Changes to `schema.prisma` aren't taking effect**
Any time you edit `prisma/schema.prisma`, you need to run this again:
```bash
npx prisma generate
npx prisma migrate dev
```

---

## About the design

The visual theme is meant to feel like a warm, personal notebook rather than a corporate dashboard — a cream paper background, serif headings, a rust-orange and moss-green color pairing, and a small "folded corner" detail on every post card as a nod to a dog-eared page. Dark mode keeps the same warmth with deep ink tones instead of pure black.

---

## Credits

Built as a capstone project for the Full Stack Development internship at Zynvex Solutions.

**Intern:** Samrina Manahil
**Intern ID:** ZYNVEX-CERT-0114
