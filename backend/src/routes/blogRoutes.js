import express from "express";
const router = express.Router();
import {
  createBlog,
  getAllBlogs,
  singleBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import { verifyToken } from "../middleware/verifyToken.js";

import { upload } from '../middleware/multer.js';
import { optionalVerifyToken } from "../middleware/optionalVerifyToken.js";


// ADMIN / AUTH
router.post("/", verifyToken, createBlog);
router.delete('/:slug', verifyToken, deleteBlog);
router.put("/:slug", verifyToken, upload.single("image"), updateBlog);

// PUBLIC
router.get("/", optionalVerifyToken, getAllBlogs);
router.get("/:slug", singleBlog);

// visitCounts
export default router;
