# Phase 6: UI/UX Design — Meliva Application

## 1. Overview
Phase 6 defines the visual appearance, interaction patterns, and user experience principles for **Meliva**, ensuring the application feels welcoming, trustworthy, and effortless to use on both mobile and desktop devices.

---

## 2. Design Principles
- **Warm & Community-Focused:** Use inviting colors and friendly, respectful copy that emphasizes sustainability and neighborly sharing.
- **Clarity & Speed:** Minimize steps to post a meal or request food; surface key details (servings, pickup window, allergens) at a glance.
- **Privacy & Trust:** Display approximate distance before acceptance and reveal exact pickup details only after a request is confirmed.
- **Accessibility First:** High-contrast text, readable typography, clear focus states, and screen-reader-friendly labels.

---

## 3. Visual Identity
- **Color Palette:**
  - **Primary:** Warm Sage / Fresh Green (symbolizing fresh food and sustainability).
  - **Secondary / Accent:** Soft Terracotta / Amber (for primary calls-to-action like "Post a Meal" and "Request").
  - **Neutrals:** Clean off-white backgrounds, soft gray surfaces/cards, and dark charcoal text for high readability.
  - **Semantic Colors:** Green (Accepted/Available), Amber (Pending), Red (Allergen warning/Declined).
- **Typography:** Clean, modern sans-serif font hierarchy with clear distinction between page titles, card headings, and body/metadata text.

---

## 4. Core Screens & User Flows

### 4.1 Onboarding, Registration & Login
- Simple, distraction-free auth screens with clear validation feedback.
- Quick role selection (Donor, Receiver, or Both) during sign-up.

### 4.2 Home / Meal Discovery Feed
- **Top Bar:** Search input, location indicator, and quick filter chips (e.g., Vegetarian, Vegan, Nearby, Available Now).
- **Meal Cards:** Photo thumbnail, meal title, servings left, pickup window, approximate distance, and dietary/allergen badges.
- **Empty State:** Friendly message encouraging users to adjust filters or check back soon.

### 4.3 Meal Detail & Request Flow
- Full meal description, allergen highlights, donor summary, and pickup window.
- Prominent **Request Meal** button with instant confirmation and status tracking.

### 4.4 Post a Meal (Donor Flow)
- Streamlined single-page or 2-step form: Photo, Title/Description, Servings, Dietary/Allergen tags, Pickup Window, and Location.
- Instant preview before publishing.

### 4.5 Requests & Notifications
- Dedicated **Requests** tab separated into *Incoming* (for Donors) and *My Requests* (for Receivers).
- Clear status pills (`Pending`, `Accepted`, `Completed`, `Cancelled`) and one-tap **Accept / Decline / Mark Completed** actions.

---

## 5. Responsive Layout & Navigation
- **Mobile:** Bottom navigation bar (*Discover*, *Post*, *Requests*, *Profile*) for thumb-friendly access.
- **Desktop:** Persistent top or side navigation with a multi-column card grid for meal discovery.
