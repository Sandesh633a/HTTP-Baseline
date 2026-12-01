const express = require("express");
const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

// Basic security headers for demonstration.
// For production, use a maintained security middleware such as Helmet
// and configure a Content Security Policy suitable for your application.
app.use((req, res, next) => {
  res.set({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY"
  });
  next();
});

// Never place credentials in query strings.
// Use HTTPS and an Authorization header for bearer tokens.
// Validate input, enforce authorization on the server, and avoid logging secrets.

app.get("/security-demo", (req, res) => {
  res.json({
    message: "Security headers added",
    advice: "Use HTTPS, validate input, authenticate and authorize requests."
  });
});

module.exports = app;
