# Phase 21: Backend Integration — Meliva Application

## 1. Overview
Phase 21 connects the **Meliva** frontend pages to the backend REST API and database layer.

## 2. Implemented Components
- **Backend API ([server.js](file:///c:/Users/Dell/OneDrive/DesktopDesktop/APP%20MOCK/backend/server.js)):**
  - `GET /api/health` — Service health check
  - `POST /api/auth/register` & `POST /api/auth/login` — User registration and authentication
  - `GET /api/meals` & `POST /api/meals` — Meal listing and creation
  - `GET /api/requests`, `POST /api/requests`, `PATCH /api/requests/:id` — Meal request lifecycle
  - `GET /api/notifications` — User notifications
- **Frontend API Client ([api.js](file:///c:/Users/Dell/OneDrive/DesktopDesktop/APP%20MOCK/src/services/api.js)):**
  - Provides `MelivaAPI` methods for all frontend pages to communicate with `http://localhost:4000/api`.
