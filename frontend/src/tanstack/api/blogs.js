// API abstraction layer (tanstack/api/blog.js)

import api from "../lib/api";

// Get all blogs
export const getAllBlogs = async () => {
  const { data } = await api.get("/blogs");
  return data; 
};

// Get a single blog by slug
export const getSingleBlog = async (slug) => {
  const { data } = await api.get(`/blogs/${slug}`);
  return data;
};


export const updateBlog = async ({ slug, data }) => {
  if (!slug) throw new Error("Missing blog slug");

  const config =
    data instanceof FormData
      ? { headers: { "Content-Type": "multipart/form-data" } }
      : {};

  const res = await api.put(`/blogs/${slug}`, data, config);
  return res.data;
};


// Create a new blog
export const createBlog = async (blogData) => {
  const { data } = await api.post("/blogs", blogData);
  return data;
};

// Delete a blog
export const deleteBlog = async (slug) => {
  const { data } = await api.delete(`/blogs/${slug}`);
  return data;
};




export default api;