# Phase 5: Feature Planning — Meliva Application

## 1. Overview
Phase 5 outlines the core features of the **Meliva** application, translating user needs and target personas into concrete product capabilities.

---

## 2. Main Features

### 2.1 User Registration
- **Sign-Up Flow:** Allow new users to register with email/phone, password, and display name.
- **Role Selection:** Support flexible participation as a Food Donor, Food Receiver, or Community Member.
- **Profile Setup:** Capture optional dietary preferences, neighborhood/area, and basic contact preferences.
- **Validation:** Enforce input validation and account verification for trust and safety.

### 2.2 User Login & Session Management
- **Authentication:** Secure sign-in with email/phone and password.
- **Session Handling:** Persistent, secure sessions with a clear logout option.
- **Password Recovery:** Self-service password reset flow.

### 2.3 Meal Posting (Food Donors)
- **Create Meal Listing:** Post a meal with title, description, quantity/servings, pickup window, approximate location, and optional photo.
- **Dietary & Allergen Tags:** Tag meals (e.g., Vegetarian, Vegan, Halal, Gluten-Free, Contains Nuts/Dairy).
- **Manage Listings:** Edit details, pause/resume availability, or mark a meal as claimed/completed.

### 2.4 Meal Discovery (Food Receivers)
- **Browse & Search:** View available meals in real time with keyword search.
- **Filtering & Sorting:** Filter by distance/neighborhood, dietary tags, and pickup time.
- **Meal Detail View:** Inspect full meal descriptions, allergen warnings, portion count, and donor profile summary.

### 2.5 Request & Pickup Management
- **Submit Request:** Receivers can request an available meal with a single action.
- **Review Requests:** Donors can accept or decline incoming requests.
- **Status Tracking:** Clear lifecycle states (`Pending`, `Accepted`, `Declined`, `Completed`, `Cancelled`) with in-app notifications.
- **Privacy-First Handoff:** Reveal exact pickup instructions/address only after a request is accepted.
