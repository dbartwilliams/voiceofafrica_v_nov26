import api from "../lib/api.js"

// GET comments for a blog
export const getCommentsByBlog = async (blogId) => {
  const { data } = await api.get(`/blogs/${blogId}/comments`);
  return Array.isArray(data) ? data : data.comments || []; // ← Fixed
};

// CREATE comment or reply
export const createComment = async ({ blogId, content, parentId }) => {
  const { data } = await api.post(`/blogs/${blogId}/comments`, {
    content,
    parentId,
  });
  return data;
};

// DELETE comment
export const deleteComment = async (commentId) => {
  await api.delete(`/comments/${commentId}`);
};

export const toggleLikeComment = async (commentId) => {
  const { data } = await api.post(`/comments/${commentId}/like`);
  return data; // { liked: true, likesCount: 5 }
};
