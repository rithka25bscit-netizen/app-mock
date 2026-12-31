# Phase 10: Development Environment Setup — Meliva Application

## 1. Overview
Phase 10 verifies and documents the local development environment for **Meliva**, including installed runtimes, version control, and repository configuration.

---

## 2. Verified Tools & Versions
- **Node.js:** `v26.15.0`
- **Git:** `2.56.1.windows.2`
- **Remote Repository:** `origin` → `https://github.com/rithka25bscit-netizen/app-mock.git`

> [!NOTE]
> On Windows PowerShell, if `npm` is blocked by script execution policy, use `npm.cmd` (e.g., `npm.cmd install`, `npm.cmd run dev`).

---

## 3. Repository Configuration
- Added `.gitignore` to exclude `node_modules/`, `dist/`, `build/`, `.env`, and log files.
- Configured `master` branch tracking `origin/master`.

---

## 4. Quick Start for Developers
1. **Clone the repository:**
   ```bash
   git clone https://github.com/rithka25bscit-netizen/app-mock.git
   cd app-mock
   ```
2. **Preview the Phase 8 Prototype:**
   Open `prototype/index.html` in any modern web browser.
3. **Next Steps (Implementation):**
   Initialize the frontend (`Vite + React + TypeScript`) and backend (`Node.js + Express + PostgreSQL/Prisma`) workspaces.
