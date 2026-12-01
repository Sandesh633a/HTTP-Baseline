const express = require("express");
const router = express.Router();

// Browser/shared-cache freshness for 60 seconds.
router.get("/cache", (req, res) => {
  res.set("Cache-Control", "public, max-age=60");
  res.json({ message: "This response may be cached for 60 seconds." });
});

// Sensitive or user-specific response: do not store it.
router.get("/private-data", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ message: "Private response; do not store." });
});

// Validators (ETag) allow conditional revalidation.
router.get("/etag-demo", (req, res) => {
  const representation = JSON.stringify({ version: 1, message: "Stable content" });
  const etag = 'W/"demo-v1"';
  res.set("ETag", etag);

  if (req.headers["if-none-match"] === etag) {
    return res.status(304).end();
  }
  res.type("application/json").send(representation);
});

module.exports = router;
