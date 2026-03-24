require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

console.log("Server file started");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Routes
console.log("Loading routes...");
try {
  const authRoutes = require("./routes/auth");
  const testRoutes = require("./routes/test");
  const resultRoutes = require("./routes/result");

  app.use("/api/auth", authRoutes);
  app.use("/api/test", testRoutes);
  app.use("/api/result", resultRoutes);

  console.log("All routes loaded successfully");
} catch (err) {
  console.log("Route loading error:", err.message);
  console.log("Stack:", err.stack);
}

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log("Server started on " + process.env.PORT);
    });
  })
  .catch((err) => {
    console.error("MongoDB error:", err);
  });