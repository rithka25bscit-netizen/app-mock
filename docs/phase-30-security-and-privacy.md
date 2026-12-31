# Phase 30: Security & Privacy Management — Meliva Application

## 1. Overview
Phase 30 defines the security, privacy, and community safety controls for **Meliva** to protect user information, ensure secure communication, and support safe meal-sharing activities.

---

## 2. Protecting User Information
- **Password Security:** Hash all user passwords with `bcrypt` (never store plaintext passwords).
- **Authentication & Sessions:** Use signed, short-lived JWTs or HTTP-only secure cookies for session management.
- **Data Minimization:** Collect only essential profile fields (name, email, area, role, optional phone).
- **Input Validation & Sanitization:** Validate and sanitize all form and API inputs to prevent XSS and SQL injection.

---

## 3. Secure Communication
- **HTTPS / TLS:** Enforce HTTPS in production for all frontend-to-backend API traffic (`src/services/api.js` → `backend/server.js`).
- **CORS Policy:** Restrict backend CORS origins to trusted Meliva frontend domains.
- **Rate Limiting:** Apply rate limiting on `/api/auth/login`, `/api/auth/register`, and request endpoints to prevent brute-force and spam attacks.

---

## 4. Safe Meal-Sharing & Privacy Controls
- **Privacy-First Location:** Show only approximate neighborhood/distance (`0.5 km`) on public meal cards; reveal exact pickup address only after a donor accepts a request.
- **Allergen & Dietary Transparency:** Require clear dietary/allergen labeling on every meal post.
- **Community Moderation:** Use the Admin Panel (`src/pages/admin.html`) to verify users, remove flagged meal posts, and resolve reported safety issues.
- **Audit & Reporting:** Allow users to report unsafe listings or no-shows and submit feedback (`src/pages/feedback.html`).
