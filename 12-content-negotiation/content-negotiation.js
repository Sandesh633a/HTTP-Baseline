const express = require("express");
const router = express.Router();

router.get("/format", (req, res) => {
  // Express negotiates against the client's Accept header.
  const selected = req.accepts(["json", "html", "text"]);

  if (!selected) {
    return res.status(406).json({ error: "No acceptable representation available" });
  }

  res.vary("Accept");

  if (selected === "html") {
    return res.type("html").send("<h1>Hello</h1><p>HTML representation</p>");
  }
  if (selected === "text") {
    return res.type("text").send("Hello - plain text representation");
  }
  return res.json({ message: "Hello", representation: "JSON" });
});

module.exports = router;
