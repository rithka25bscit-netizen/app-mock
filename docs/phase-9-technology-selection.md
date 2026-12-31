# Phase 9: Technology Selection — Meliva Application

## 1. Overview
Phase 9 defines the recommended technology stack for building, deploying, and maintaining **Meliva**, balancing rapid development, scalability, and ease of maintenance.

---

## 2. Recommended Tech Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend (Web / Mobile-Responsive)** | **React** (with **Vite** + **TypeScript**) | Component-based architecture, fast dev server, strong type safety, and responsive UI support. |
| **Styling** | **Tailwind CSS** | Rapid UI development with consistent spacing, colors, and mobile-first responsiveness. |
| **Backend / API** | **Node.js** with **Express** (or **Fastify**) | JavaScript/TypeScript across the full stack, lightweight REST APIs, and large ecosystem. |
| **Database** | **PostgreSQL** (with **Prisma ORM**) | Reliable relational data model for users, meal listings, and request state transitions. |
| **Authentication** | **JWT (JSON Web Tokens)** + **bcrypt** | Stateless, secure session handling and password hashing. |
| **File / Image Storage** | **Cloudinary** or **AWS S3** | Scalable storage and optimization for user-uploaded meal photos. |
| **Real-Time / Notifications** | **WebSockets (Socket.io)** or **Push Notifications** | Instant updates when meal requests are created, accepted, or completed. |
| **Hosting & Deployment** | **Vercel** (Frontend) + **Render / Railway** (Backend & DB) | Simple CI/CD integration with GitHub and managed PostgreSQL hosting. |
| **Version Control & CI/CD** | **Git & GitHub** (with **GitHub Actions**) | Automated testing, linting, and deployment pipelines. |

---

## 3. Key Architecture Decisions
- **TypeScript Everywhere:** Reduces runtime bugs between frontend forms, API payloads, and database models.
- **Relational Data Integrity:** PostgreSQL ensures consistent request states (`Pending` → `Accepted` → `Completed`) and prevents double-booking of meal servings.
- **Mobile-First Web App:** Starting with a responsive web app allows immediate access on any device without app-store friction, with the option to wrap as a PWA or React Native app later.
