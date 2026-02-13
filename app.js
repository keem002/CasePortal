require("dotenv").config();
const express = require("express");

const authRoutes = require("./routes/authRoutes");
const caseRoutes = require("./routes/caseRoutes");
const hearingRoutes = require("./routes/hearingRoutes");

const app = express();

// 🔥 REQUEST LOGGER (DEBUG)
app.use((req, res, next) => {
  console.log("🔥 REQUEST:", req.method, req.url);
  next();
});

app.use(express.json());

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/hearings", hearingRoutes);

// ✅ HEALTH CHECK
app.get("/", (req, res) => {
  res.send("CasePortal API is running");
});

module.exports = app;
