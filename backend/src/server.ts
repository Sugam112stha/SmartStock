
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartStock API is running!",
    timestamp: new Date()
  });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SmartStock API running on port ${PORT}`);
});
