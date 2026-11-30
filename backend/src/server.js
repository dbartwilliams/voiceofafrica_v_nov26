// server.js
import dotenv from "dotenv";
dotenv.config();

import express from "express";
// import path from 'path';
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/connectDB.js";

import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import commentsRoutes from "./routes/commentRoutes.js";
import userRoutes from "./routes/userRoutes.js";


const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:7710",
    credentials: true,
  })
);


app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api", commentsRoutes);
app.use("/api/users", userRoutes);

// Server
const PORT = process.env.PORT || 7700;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
