import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import leaderboardRoutes from "./routes/leaderboardRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

// Load env (must be at top for Render)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ CORS for Vercel Frontend + Render
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,               // your Vercel URL (set in Render)
      "http://localhost:5173"                 // local dev
    ],
    credentials: true,
  })
);

app.use(express.json());

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/categories", categoryRoutes);

// Health Check (Render pings this)
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "BrainQuizzer API is running" });
});

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");

    // Start server only after DB connects
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});
