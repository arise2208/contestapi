const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Load contests.json once at startup
const contests = JSON.parse(
  fs.readFileSync("contests.json", "utf8")
);

// Middleware
app.use(express.json());

/**
 * POST /contests
 * Body:
 * {
 *   "contestIds": [2189, 2190, 2191, 2193]
 * }
 */
app.post("/contests", (req, res) => {
  const { contestIds } = req.body;

  if (!Array.isArray(contestIds)) {
    return res.status(400).json({
      error: "contestIds must be an array"
    });
  }

  const result = {};

  for (const id of contestIds) {
    const key = String(id);
    result[key] = contests[key] || [];
  }

  res.json(result);
});

// Health check
app.get("/", (_, res) => {
  res.send("✅ Contest backend running");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
