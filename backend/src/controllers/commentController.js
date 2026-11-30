import Blog from "../models/Blog.js";
import Comment from "../models/Comment.js";

/* =========================
   ADD COMMENT
========================= */
export const addComment = async (req, res, next) => {
  try {
    const { content, parentId } = req.body;
    const { blogId } = req.params;

    if (!content?.trim()) {
      return res.status(400).json({ message: "Comment cannot be empty" });
    }

    const comment = await Comment.create({
      content,
      user: req.user._id,
      blog: blogId,
      parentId: parentId || null,
    });

    await Blog.findByIdAndUpdate(blogId, {
      $inc: { commentsCount: 1 },
    });

    await comment.populate("user", "name userAvatar");

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

/* =========================
   GET COMMENTS
========================= */
export const getComments = async (req, res, next) => {
  try {
    const { blogId } = req.params;

    const comments = await Comment.find({
      blog: blogId,
      parentId: null,
    })
      .populate("user", "name userAvatar")
      .populate({
        path: "replies",
        populate: { path: "user", select: "name userAvatar" },
      })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(comments);
  } catch (err) {
    next(err);
  }
};

/* =========================
   DELETE COMMENT
========================= */
export const deleteComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // only owner (or admin later)
    if (comment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Comment.deleteOne({ _id: commentId });

    await Blog.findByIdAndUpdate(comment.blog, {
      $inc: { commentsCount: -1 },
    });

    res.status(200).json({ success: true });
  } catch (err) {
    next(err);
  }
};

/* =========================
   TOGGLE LIKE
========================= */

export const toggleLikeComment = async (req, res, next) => {
  try {
    const { commentId } = req.params;
    const userId = req.user._id; // From auth middleware

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    // Check if user already liked
    const hasLiked = comment.likes.includes(userId);

    if (hasLiked) {
      // Unlike: Remove user from likes array
      await Comment.findByIdAndUpdate(commentId, {
        $pull: { likes: userId }
      });
      res.json({ liked: false, message: "Unliked successfully" });
    } else {
      // Like: Add user to likes array
      await Comment.findByIdAndUpdate(commentId, {
        $push: { likes: userId }
      });
      res.json({ liked: true, message: "Liked successfully" });
    }
  } catch (error) {
    next(error);
  }
};
// export const toggleLikeComment = async (req, res, next) => {
//   try {
//     const { commentId } = req.params;
//     const userId = req.user._id;

//     const comment = await Comment.findById(commentId);
//     if (!comment) {
//       return res.status(404).json({ message: "Comment not found" });
//     }

//     const index = comment.likes.indexOf(userId);

//     if (index === -1) {
//       comment.likes.push(userId);
//     } else {
//       comment.likes.splice(index, 1);
//     }

//     await comment.save();

//     res.status(200).json({
//       success: true,
//       liked: index === -1,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
