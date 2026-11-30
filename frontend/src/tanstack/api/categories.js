// tanstack/api/categories.js
import api from "../lib/api";

// Get all categories
export const getAllCategories = async () => {
  const { data } = await api.get("/categories");
  return data.categories; // 
};

// Create a new category
export const createCategory = async (categoryData) => {
  const { data } = await api.post("/categories", categoryData);
  // return data;
  return data.category;
};

// Update category
export const updateCategory = async ({ slug, ...data }) => {
  const res = await api.put(`/categories/${slug}`, data);
  return res.data;
};

// Delete category
export const deleteCategory = async (slug) => {
  const { data } = await api.delete(`/categories/slug/${slug}`);
  return data.message; 
};