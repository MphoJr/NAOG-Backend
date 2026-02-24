const express = require("express");
const sermonsRouter = require("./routes/sermons");

const app = express();

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome 👋 The API is running.",
    tip: "Try /api or check the docs/readme for available endpoints.",
  });
});

// API routes
app.use("/api/sermons", sermonsRouter);

// Serve uploaded files
app.use("/uploads", express.static("uploads"));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found 🙂",
    path: req.originalUrl,
    hint: "Check the available endpoints in the README or try GET /",
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
