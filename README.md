# MyBlog — Full Stack Personal Blogging Platform

**Capstone Project Report — Full Stack Development Internship**

| | |
|---|---|
| **Intern Name** | Samrina Manahil |
| **Intern ID** | ZYNVEX-CERT-0114 |
| **Internship Domain** | Full Stack Development |
| **Organization** | Zynvex Solutions |
| **Project Title** | MyBlog — Full Stack Personal Blog Platform |

---

## 1. Project Overview

MyBlog is a complete, production-style personal blogging platform that allows users to register an account, write and publish blog posts, upload images, organize content into categories, and engage with other users' posts through comments.

The project was built to function as a real, usable product rather than a simplified demo — covering the full lifecycle of a blogging application: user authentication, content creation and management, media handling, search and discovery, and deployment to a live, publicly accessible environment.

Both the frontend (the interface users interact with) and the backend (business logic, authentication, and database operations) are implemented within a single unified codebase using Next.js, following modern full-stack development practices.

---

## 2. Objective

The objective of this project was to independently design, build, and deploy a full-stack web application that demonstrates practical competency across:

- Frontend development and responsive UI/UX design
- Backend API design and server-side logic
- Relational database design and management
- User authentication and security best practices
- Form validation and error handling
- File/image upload handling
- Cloud deployment and environment configuration
- Debugging and troubleshooting real-world development issues

---

## 3. Core Features

### 3.1 User Authentication
Users can register with a name, email, and password. Passwords are never stored in plain text — they are hashed using bcrypt before being saved to the database. Login sessions are managed using signed JWT (JSON Web Tokens) stored in secure, HTTP-only cookies, preventing client-side script access to session data.

### 3.2 Post Management (Full CRUD)
Authenticated users can create, read, update, and delete their own blog posts. Each post includes a title, short summary, full content body, an optional category, and an optional cover image. Posts can be saved as a **draft** for later editing or **published** immediately, giving users control over their publishing workflow.

### 3.3 Image Uploads
Users can upload a cover image for each post and a profile picture for their account. Uploaded files are validated for type and size before being accepted.

### 3.4 Search and Category Filtering
The homepage includes a live search bar that filters posts by keyword in real time, alongside category filter buttons. Both filters can be combined simultaneously to narrow results.

### 3.5 Comments
Logged-in users can leave comments on any published post. Users are restricted to deleting only their own comments, enforced at the API level, not just hidden in the UI.

### 3.6 Personal Dashboard
Each user has a private dashboard displaying their own content statistics: total posts, published vs. draft counts, and number of categories used, along with quick access to create, edit, or delete their posts.

### 3.7 Dark Mode
A theme toggle allows users to switch between light and dark modes, with the preference persisted in the browser for future visits.

### 3.8 Responsive Design
The interface is fully responsive, adapting cleanly across mobile, tablet, and desktop screen sizes.

---

## 4. Technology Stack

### Frontend
| Technology | Role |
|---|---|
| **Next.js 14** (App Router) | Core framework handling routing, server-side rendering, and API routes |
| **TypeScript** | Static type checking to reduce runtime errors and improve code reliability |
| **Tailwind CSS** | Utility-first CSS framework for consistent, maintainable styling |
| **React Hook Form** | Efficient form state management and validation handling |
| **Zod** | Schema-based validation, shared across both client and server for consistent rule enforcement |
| **Zustand** | Lightweight global state management for authentication state |

### Backend
| Technology | Role |
|---|---|
| **Next.js API Routes** | RESTful backend endpoints for authentication, posts, comments, and uploads — no separate server required |
| **Prisma ORM** | Type-safe database access layer; auto-generates a fully typed client from the schema definition |
| **PostgreSQL** | Relational database storing all application data (users, posts, categories, comments) |
| **Neon** | Serverless PostgreSQL hosting provider, used to host the production database |

### Authentication & Security
| Technology | Role |
|---|---|
| **bcryptjs** | One-way password hashing |
| **jsonwebtoken (JWT)** | Signed session tokens for authentication |
| **HTTP-only cookies** | Secure client-side session storage, inaccessible to JavaScript |

### Deployment
| Technology | Role |
|---|---|
| **Vercel** | Hosting platform for the live application, with automatic build and deployment |
| **Git & GitHub** | Version control and source code hosting |

---

## 5. Database Design

The application uses a relational schema with four core models, managed through Prisma:

- **User** — stores account credentials, profile information (name, bio, avatar), and timestamps
- **Post** — stores blog post content, publication status, and foreign key relationships to its author and category
- **Category** — stores reusable content categories that posts can be filtered and grouped by
- **Comment** — stores user comments, linked to both the post and the commenting user

Relationships are enforced at the database level, including cascading deletes (e.g., deleting a post automatically removes its associated comments) to maintain data integrity.

---

## 6. System Architecture

myblog/
├── app/
│   ├── page.tsx                 Homepage — post feed, search, category filters
│   ├── login/ , register/       Authentication pages
│   ├── dashboard/                User dashboard and post editor (create/edit)
│   ├── post/[slug]/              Public post view with comment section
│   ├── profile/                   Profile management page
│   ├── about/                     Static informational page
│   └── api/                       Backend REST endpoints
│       ├── auth/                    Register, login, logout, session check
│       ├── posts/                   Post CRUD operations
│       ├── posts/[id]/comments/     Comment operations per post
│       ├── categories/              Category listing and creation
│       ├── upload/                  Image upload handling
│       └── profile/                 Profile update endpoint
├── components/                   Reusable UI components
├── lib/                           Shared utilities — database client, auth logic, validation schemas
├── prisma/
│   ├── schema.prisma               Database schema definition
│   └── seed.js                     Database seeding script for demo content
└── public/uploads/                Local storage path for uploaded media

---

## 7. Deployment

The application is deployed on **Vercel**, using **Neon** as the production PostgreSQL database provider.

A key configuration detail: Vercel caches project dependencies between deployments, which can prevent Prisma's client from automatically regenerating. To address this, the build script was explicitly configured as:

```json
"build": "prisma generate && next build"
```

This guarantees the Prisma client is always regenerated against the current schema on every deployment, preventing stale-client errors in production.

---

## 8. Challenges Encountered and Resolved

During development, several real-world issues were identified and resolved, reflecting practical debugging experience:

1. **Form validation failing silently** — Input fields appeared filled but were flagged as empty on submission. Root cause: custom form components were not forwarding refs to `react-hook-form`, breaking its ability to read input values. Resolved by wrapping components in `React.forwardRef`.

2. **Database strategy pivot** — The project initially targeted a fully local SQLite-based setup for simplicity, then was migrated to a hosted PostgreSQL (Neon) database to support production deployment on Vercel, which does not provide persistent local file storage.

3. **Vercel build failures with Prisma** — Production builds failed due to Prisma's client not regenerating automatically under Vercel's dependency caching. Resolved by explicitly chaining `prisma generate` into the build command.

4. **Git remote configuration conflicts** — Resolved repository linkage issues during the GitHub push process by correctly clearing and reassigning the Git remote origin.

---

## 9. Design Approach

The interface was designed to feel like a warm, personal notebook rather than a generic dashboard — using a cream paper-toned background, serif typography for headings, a rust-orange and moss-green color palette, and a folded-corner visual detail on post cards. Dark mode preserves this same warmth using deep ink tones rather than pure black, maintaining visual consistency across both themes.

---

## 10. Conclusion

This project demonstrates end-to-end full-stack development capability — from database design and secure authentication, through building a complete content management workflow, to deploying and debugging a live production application. It reflects not only feature implementation but also practical problem-solving through real deployment and integration challenges encountered along the way.
