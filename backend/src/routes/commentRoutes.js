import express from "express";
const router = express.Router();

import {
  getComments,
  addComment,
  deleteComment,
  toggleLikeComment,
} from "../controllers/commentController.js";

import { verifyToken } from "../middleware/verifyToken.js";

// Get comments for a blog - becomes /api/blogs/:blogId/comments
router.get('/blogs/:blogId/comments', getComments);

// Create comment - becomes /api/blogs/:blogId/comments  
router.post('/blogs/:blogId/comments',verifyToken, addComment);

// Like comment - becomes /api/comments/:commentId/like
router.post('/comments/:commentId/like', verifyToken, toggleLikeComment);

// Delete comment - becomes /api/comments/:commentId
router.delete('/comments/:commentId', verifyToken, deleteComment);


export default router;
