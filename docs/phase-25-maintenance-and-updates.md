# Phase 25: Maintenance & Updates — Meliva Application

## 1. Overview
Phase 25 establishes the ongoing maintenance, feature improvement, and release update process for **Meliva** after deployment.

---

## 2. Maintenance & Monitoring
- **Health Checks:** Monitor `GET /api/health` to ensure backend availability.
- **Dependency Updates:** Regularly review and update `package.json` dependencies (`express`, `cors`) for security patches.
- **Data Integrity:** Periodically audit meal expiration states and request lifecycles (`pending`, `accepted`, `declined`, `completed`, `cancelled`).

---

## 3. Planned Feature Improvements
- **Real-Time Alerts:** Upgrade simulated notifications in `notifications.html` to WebSockets or Push Notifications.
- **Database Persistence:** Connect `backend/server.js` to PostgreSQL using `DATABASE_URL` per the Phase 11 schema.
- **Enhanced Discovery:** Add map-based distance filtering and saved dietary preferences on `discover-meals.html`.
- **Community Trust:** Add donor/receiver ratings and verified neighborhood badges.

---

## 4. Release & Update Workflow
1. Create a feature or fix branch from `master`.
2. Implement changes and run `npm run check` to verify syntax.
3. Commit with a clear message (`feat:`, `fix:`, `docs:`) and push to `origin/master`.
4. Hosting providers automatically deploy the latest update.
