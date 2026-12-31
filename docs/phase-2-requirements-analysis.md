# Phase 2: Requirements Analysis — Meliva Application

## 1. Overview
Phase 2 analyzes the core user needs for **Meliva**, focusing on **sharing meals**, **finding food**, and **managing requests**. These needs are translated into concrete user stories, functional requirements, and acceptance criteria.

---

## 2. User Roles
- **Meal Sharer (Donor/Provider):** Users who have surplus meals or food items to share with others.
- **Food Seeker (Recipient):** Users looking for available meals or food nearby.
- **Administrator / Moderator (Optional):** Oversees safety, guidelines, and dispute resolution.

---

## 3. Core User Needs & Requirements

### 3.1 Sharing Meals
**User Need:** Users want a fast, simple way to post available meals so surplus food is not wasted.
- **Requirements:**
  - Create a meal listing with title, description, quantity/servings, pickup location, availability window, and dietary/allergen tags.
  - Upload or attach an optional photo of the meal.
  - Edit, pause, or mark a meal listing as claimed/unavailable.

### 3.2 Finding Food
**User Need:** Users want to quickly discover safe, relevant, and nearby food options.
- **Requirements:**
  - Browse and search available meal listings in real time.
  - Filter listings by location/distance, dietary preferences (e.g., vegetarian, vegan, halal, gluten-free), and pickup time.
  - View full meal details, including allergen warnings and pickup instructions.

### 3.3 Managing Requests
**User Need:** Both sharers and seekers need a clear, reliable way to coordinate meal pickups.
- **Requirements:**
  - **Seekers** can submit a request for an available meal and track its status (`Pending`, `Accepted`, `Declined`, `Completed`, `Cancelled`).
  - **Sharers** can view incoming requests, accept or decline them, and mark a handoff as completed.
  - Automatic quantity/availability updates when a request is accepted or completed.
  - In-app notifications for request status changes.

---

## 4. Non-Functional Considerations
- **Trust & Safety:** Clear allergen/dietary labeling and basic user profile verification.
- **Responsiveness:** Mobile-friendly interface for quick posting and on-the-go discovery.
- **Reliability:** Consistent request state transitions to prevent double-booking of the same meal.
