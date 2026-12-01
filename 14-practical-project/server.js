const express = require("express");
const cacheRouter = require("../09-http-caching/caching");
const negotiationRouter = require("../12-content-negotiation/content-negotiation");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// Small in-memory store for learning only. Data resets when server restarts.
const users = new Map([
  [101, { id: 101, name: "Asha", email: "asha@example.com" }],
  [102, { id: 102, name: "Rahul", email: "rahul@example.com" }]
]);

app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY"
  });
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "HTTP Fundamentals API is running", docs: "/api-info" });
});

app.get("/api-info", (req, res) => {
  res.json({
    topics: ["HTTP methods", "parameters", "headers", "status codes",
      "caching", "URL encoding", "security", "content negotiation"]
  });
});

// Query parameter example: /search?q=http&page=2
app.get("/search", (req, res) => {
  const { q = "", page = "1" } = req.query;
  const pageNumber = Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    return res.status(400).json({ error: "page must be a positive integer" });
  }
  res.json({ query: q, page: pageNumber });
});

// Path parameter example: /users/101
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid user ID" });
  const user = users.get(id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// POST: create a resource
app.post("/users", (req, res) => {
  const { name, email } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Valid name and email are required" });
  }
  const id = Math.max(100, ...users.keys()) + 1;
  const user = { id, name: name.trim(), email };
  users.set(id, user);
  res.location(`/users/${id}`).status(201).json(user);
});

// PUT: replace/update a resource
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!users.has(id)) return res.status(404).json({ error: "User not found" });
  const { name, email } = req.body || {};
  if (typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Valid name and email are required" });
  }
  const user = { id, name: name.trim(), email };
  users.set(id, user);
  res.json(user);
});

// PATCH: partial update
app.patch("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = users.get(id);
  if (!existing) return res.status(404).json({ error: "User not found" });
  const updated = { ...existing, ...req.body, id };
  users.set(id, updated);
  res.json(updated);
});

// DELETE: remove a resource
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!users.has(id)) return res.status(404).json({ error: "User not found" });
  users.delete(id);
  res.status(204).end();
});

// HEAD is automatically supported by Express for matching GET routes.
app.use(cacheRouter);
app.use(negotiationRouter);

// Demonstrate request body and headers.
app.post("/inspect", (req, res) => {
  res.json({
    contentType: req.get("Content-Type") || null,
    userAgent: req.get("User-Agent") || null,
    receivedBody: req.body
  });
});

// Central error handler
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`HTTP Fundamentals API listening at http://localhost:${PORT}`);
});
