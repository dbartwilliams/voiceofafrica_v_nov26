// routes/categoryRoutes.js
import express from "express";
import {
  getAllCategories,
  createCategory,
  deleteCategoryBySlug,
  UpdateCategory,
} from "../controllers/categoryController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// PUBLIC
router.get("/", getAllCategories);

// ADMIN / AUTH
router.post("/", verifyToken, createCategory);
router.put("/:slug", UpdateCategory);
router.delete(":slug", verifyToken, deleteCategoryBySlug);

export default router;