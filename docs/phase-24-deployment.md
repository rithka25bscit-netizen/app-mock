# Phase 24: Application Deployment — Meliva Application

## 1. Overview
Phase 24 prepares **Meliva** for production deployment, installation, and ongoing updates.

---

## 2. Local Build & Run
1. **Install backend dependencies:**
   ```bash
   npm install
   ```
2. **Verify syntax:**
   ```bash
   npm run check
   ```
3. **Start the backend server:**
   ```bash
   npm start
   ```
   The API will run at `http://localhost:4000`.
4. **Open the frontend:**
   Open `src/pages/home.html` (or `prototype/index.html`) in any modern web browser.

---

## 3. Production Deployment Guide
- **Frontend (`src/pages/` & `prototype/`):**
  - Deploy as a static site on **Vercel**, **Netlify**, or **GitHub Pages**.
  - Update `API_BASE` in `src/services/api.js` to point to the production backend URL.
- **Backend (`backend/server.js`):**
  - Deploy on **Render**, **Railway**, or **Fly.io** using `npm start`.
  - Set environment variables: `PORT` and `DATABASE_URL` (PostgreSQL).

---

## 4. Updates & Maintenance
- Push changes to the `master` branch on GitHub (`https://github.com/rithka25bscit-netizen/app-mock.git`).
- Connected hosting providers automatically rebuild and deploy new updates on every push.
