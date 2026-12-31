# Phase 11: Database Design — Meliva Application

## 1. Overview
Phase 11 defines the relational database schema for **Meliva** (targeting PostgreSQL) to store **user details**, **meal information**, and **sharing requests** with strong data integrity.

---

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ MEALS : "posts (donor_id)"
    USERS ||--o{ REQUESTS : "submits (receiver_id)"
    MEALS ||--o{ REQUESTS : "receives (meal_id)"

    USERS {
        uuid id PK
        string name
        string email UK
        string phone
        string password_hash
        string role
        string area
        boolean is_verified
        timestamp created_at
    }

    MEALS {
        uuid id PK
        uuid donor_id FK
        string title
        text description
        int servings_total
        int servings_available
        string dietary_tags
        string allergens
        string pickup_area
        string pickup_address
        timestamp pickup_start
        timestamp pickup_end
        string status
        timestamp created_at
    }

    REQUESTS {
        uuid id PK
        uuid meal_id FK
        uuid receiver_id FK
        int servings_requested
        string status
        text note
        timestamp created_at
        timestamp updated_at
    }
```

---

## 3. Table Definitions

### 3.1 `users`
Stores account, authentication, and community profile details.
- `id` (`UUID`, PK): Unique user identifier.
- `name` (`VARCHAR(100)`, NOT NULL): Display name.
- `email` (`VARCHAR(255)`, UNIQUE, NOT NULL): Login email.
- `phone` (`VARCHAR(20)`, NULLABLE): Optional contact number.
- `password_hash` (`TEXT`, NOT NULL): Bcrypt-hashed password.
- `role` (`VARCHAR(20)`, NOT NULL): `donor`, `receiver`, or `both`.
- `area` (`VARCHAR(100)`): Neighborhood/locality for discovery.
- `is_verified` (`BOOLEAN`, DEFAULT `false`): Verification status.
- `created_at` (`TIMESTAMP`, DEFAULT `NOW()`).

### 3.2 `meals`
Stores meal listings posted by donors.
- `id` (`UUID`, PK): Unique meal identifier.
- `donor_id` (`UUID`, FK → `users.id`, NOT NULL): Meal owner.
- `title` (`VARCHAR(150)`, NOT NULL): Short meal name.
- `description` (`TEXT`): Ingredients, freshness, and container notes.
- `servings_total` (`INT`, NOT NULL): Initial servings posted.
- `servings_available` (`INT`, NOT NULL): Remaining unclaimed servings.
- `dietary_tags` (`TEXT[]` / `JSONB`): e.g., `["Vegetarian", "Vegan", "Gluten-Free"]`.
- `allergens` (`TEXT[]` / `JSONB`): e.g., `["Dairy", "Nuts"]`.
- `pickup_area` (`VARCHAR(100)`, NOT NULL): Publicly visible approximate area.
- `pickup_address` (`TEXT`, NOT NULL): Exact address (revealed only after request acceptance).
- `pickup_start` / `pickup_end` (`TIMESTAMP`, NOT NULL): Availability window.
- `status` (`VARCHAR(20)`, DEFAULT `'available'`): `available`, `claimed`, `expired`, `paused`.
- `created_at` (`TIMESTAMP`, DEFAULT `NOW()`).

### 3.3 `requests`
Tracks food sharing requests between receivers and donors.
- `id` (`UUID`, PK): Unique request identifier.
- `meal_id` (`UUID`, FK → `meals.id`, NOT NULL): Requested meal.
- `receiver_id` (`UUID`, FK → `users.id`, NOT NULL): Requesting user.
- `servings_requested` (`INT`, DEFAULT `1`): Number of servings requested.
- `status` (`VARCHAR(20)`, DEFAULT `'pending'`): `pending`, `accepted`, `declined`, `completed`, `cancelled`.
- `note` (`TEXT`, NULLABLE): Optional pickup note from receiver.
- `created_at` (`TIMESTAMP`, DEFAULT `NOW()`).
- `updated_at` (`TIMESTAMP`, DEFAULT `NOW()`).

---

## 4. Key Indexes & Constraints
- **Unique Constraint:** `(meal_id, receiver_id)` on `requests` (optional, or prevent duplicate active `pending`/`accepted` requests).
- **Check Constraints:** `servings_available >= 0` and `servings_requested > 0`.
- **Indexes:** `meals(status, pickup_area)`, `meals(donor_id)`, `requests(meal_id)`, `requests(receiver_id)`.
