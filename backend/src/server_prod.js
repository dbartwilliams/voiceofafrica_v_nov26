// =======================
// Load Environment Variables
// =======================
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/connectDB.js";
import {
  errorResponserHandler,
  invalidPathHandler,
} from "./middleware/errorHandler.js";

// =======================
// API Routes
// =======================
import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import  commentsRoutes from "./routes/commentRoutes.js";

// ES Modules fix for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =======================
// Database Connection
// =======================
connectDB();

// =======================
// App Initialization
// =======================
const app = express();

// =======================
// Middleware
// =======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// Backend CORS config (Node.js/Express example)
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://voiceofafrica.co.uk' 
    : 'http://localhost:7710', // Your Vite dev server port
  credentials: true
}));

// =======================
// API Routes
// =======================
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api", commentsRoutes);


// Serve React frontend from dist
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));


// Handle all non-API/static routes with React
app.get(/^(?!\/api|\/assets|\/images).*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// =======================
// Error Handling
// =======================
app.use(invalidPathHandler);
app.use(errorResponserHandler);

// =======================
// Server Start
// =======================
const PORT = process.env.PORT || 7700;
app.listen(PORT, () => {
  console.log(
    `🚀 Server running in ${process.env.NODE_ENV} mode on PORT: ${PORT}`
  );
});