const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory store (replace with PostgreSQL pool using process.env.DATABASE_URL in production)
const db = {
  users: [
    { id: "u1", name: "Alex Morgan", email: "alex@meliva.app", role: "both", area: "Downtown" }
  ],
  meals: [
    { id: "m1", donorId: "u1", title: "Homemade Veg Pasta", servings: 2, area: "Downtown", window: "6:00 - 8:00 PM", diet: "Vegetarian", status: "available" }
  ],
  requests: [
    { id: "r1", mealId: "m1", receiverName: "Sam K.", servings: 1, status: "pending" }
  ],
  notifications: [
    { id: "n1", type: "New Meal", title: "New meal posted nearby", body: "Homemade Veg Pasta (2 servings) in Downtown.", unread: true }
  ]
};

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "meliva-backend" });
});

app.post("/api/auth/register", (req, res) => {
  const { name, email, role = "both", area = "Downtown" } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email are required." });
  const user = { id: `u${Date.now()}`, name, email, role, area };
  db.users.push(user);
  res.status(201).json({ user });
});

app.post("/api/auth/login", (req, res) => {
  const { email } = req.body;
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: "Invalid credentials." });
  res.json({ user, token: "demo-jwt-token" });
});

app.get("/api/meals", (_req, res) => {
  res.json({ meals: db.meals });
});

app.post("/api/meals", (req, res) => {
  const { title, servings = 1, area, window, diet = "Vegetarian" } = req.body;
  if (!title || !area || !window) return res.status(400).json({ error: "Title, area, and window are required." });
  const meal = { id: `m${Date.now()}`, donorId: "u1", title, servings, area, window, diet, status: "available" };
  db.meals.unshift(meal);
  db.notifications.unshift({ id: `n${Date.now()}`, type: "New Meal", title: "New meal posted", body: `${title} in ${area}`, unread: true });
  res.status(201).json({ meal });
});

app.get("/api/requests", (_req, res) => {
  res.json({ requests: db.requests });
});

app.post("/api/requests", (req, res) => {
  const { mealId, receiverName = "Guest", servings = 1 } = req.body;
  if (!mealId) return res.status(400).json({ error: "mealId is required." });
  const request = { id: `r${Date.now()}`, mealId, receiverName, servings, status: "pending" };
  db.requests.unshift(request);
  res.status(201).json({ request });
});

app.patch("/api/requests/:id", (req, res) => {
  const item = db.requests.find(r => r.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Request not found." });
  item.status = req.body.status || item.status;
  res.json({ request: item });
});

app.get("/api/notifications", (_req, res) => {
  res.json({ notifications: db.notifications });
});

app.listen(PORT, () => {
  console.log(`Meliva backend running on http://localhost:${PORT}`);
});
