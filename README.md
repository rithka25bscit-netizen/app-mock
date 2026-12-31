# Meliva — Community Meal Sharing Application

## 1. Application Name
**Meliva**

## 2. Application ID
`meliva-app` (`com.meliva.mealsharing`)

---

## 3. Application Features
Meliva is a community-driven meal-sharing platform designed to reduce food waste and connect neighbors through safe, respectful food sharing:

- **User Registration & Authentication** (`src/pages/register.html`, `src/pages/login.html`): Secure account creation, role selection, and sign-in with validation.
- **User Profile Management** (`src/pages/profile.html`): View community stats (meals shared/received) and update personal details, neighborhood, and dietary preferences.
- **Home Dashboard** (`src/pages/home.html`): Central hub displaying available meals nearby, active requests, and quick search/dietary filters.
- **Post a Meal** (`src/pages/post-meal.html`): Donors can publish surplus meals with food name, description/allergens, quantity, dietary tags, pickup area, and availability window.
- **Discover Meals & Location-Based Sharing** (`src/pages/discover-meals.html`, `src/pages/nearby-meals.html`): Search, filter by area/diet, sort by distance or servings, and use GPS/radius filtering to find meals nearby.
- **Meal Details** (`src/pages/meal-details.html`): Complete meal information including donor verification, allergen badges, servings left, pickup window, and privacy-first address sharing.
- **Meal Request Management** (`src/pages/requests.html`): Receivers can request meals and track status (`Pending`, `Accepted`, `Declined`, `Completed`, `Cancelled`); donors can accept, decline, or mark handoffs completed.
- **Notification System** (`src/pages/notifications.html`): Alerts for new meals nearby, incoming requests, and request status updates.
- **Feedback & Ratings** (`src/pages/feedback.html`): Star ratings (1–5) and written reviews for meal-sharing experiences.
- **Admin Panel** (`src/pages/admin.html`): Moderation dashboard to verify/suspend users, monitor or remove flagged meal posts, and resolve reported issues.

---

## 4. End Users
- **Food Donors (Meal Sharers):** Home cooks, families, students, caterers, and local businesses with surplus meals who want to reduce waste and help neighbors.
- **Food Receivers (Seekers):** Individuals, students, seniors, and families looking for fresh, safe, nearby meals.
- **Community Members & Volunteers:** Neighborhood residents who participate as both donors and receivers to strengthen local food security.
- **Administrators:** Moderators who oversee user verification, meal safety, and reported issues.

---

## 5. Technical Flow
1. **Frontend Layer (`src/pages/` & `prototype/index.html`):**
   - Responsive HTML/CSS/JavaScript pages with the custom **Meliva** SVG logo (`src/assets/meliva-logo.svg`).
   - User actions (registration, login, meal posting, discovery, requests, feedback) are handled in the UI and routed through `MelivaAPI` (`src/services/api.js`).
2. **API & Backend Layer (`backend/server.js`):**
   - Node.js + Express REST API (`http://localhost:4000/api`) exposing endpoints for `/auth/register`, `/auth/login`, `/meals`, `/requests`, and `/notifications`.
3. **Database & Privacy Layer (`docs/phase-11-database-design.md`, `docs/phase-30-security-and-privacy.md`):**
   - Relational schema (`users`, `meals`, `requests`) designed for PostgreSQL.
   - Privacy-first location handling: approximate area/distance is shown publicly, while exact pickup instructions are shared only after a donor accepts a request.

---

## Quick Start
```bash
npm install
npm start
```
Then open `src/pages/home.html` or `prototype/index.html` in your browser.
