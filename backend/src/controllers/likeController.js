import Blog from "../models/Blog.js"

const toggleBlogLike = async (req, res) => {
    const { blogId } = req.params;
    const userId = req.user._id;
    
    const blog = await Blog.findById(blogId);
    const hasLiked = blog.likes.includes(userId);
    
    if (hasLiked) {
      // Unlike
      await Blog.findByIdAndUpdate(blogId, {
        $pull: { likes: userId },
        $inc: { likesCount: -1 }
      });
      res.json({ liked: false, likesCount: blog.likesCount - 1 });
    } else {
      // Like
      await Blog.findByIdAndUpdate(blogId, {
        $push: { likes: userId },
        $inc: { likesCount: 1 }
      });
      res.json({ liked: true, likesCount: blog.likesCount + 1 });
    }
  };