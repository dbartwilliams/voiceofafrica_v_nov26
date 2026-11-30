
import api from '../lib/api';
import { createBlog, updateBlog, deleteBlog } from "../api/blogs";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

/* ===================
   READ QUERIES
======================= */

// Generic hook for fetching all blogs
  export const useGetAllBlogs = (filters = {}) => {
  return useQuery({
    queryKey: ['blogs', filters],
    queryFn: () => api.get('/blogs', { params: filters }).then(res => res.data.blogs),
    keepPreviousData: true,
  });
};

// Hook to fetch a single blog
export const useGetSingleBlog = (slug) => {
  return useQuery({
    queryKey: ['blogs', slug],
    queryFn: () => api.get(`/blogs/${slug}`).then(res => res.data),
    enabled: !!slug,
  });
};

// Hook to fetch a blogs by category
export const useGetBlogByCategory = (categorySlug) => {
  return useGetAllBlogs(
    categorySlug ? { category: categorySlug } : {}
  );
};

// Hook to fetch a blogs by user
export const useGetBlogByUser = (userId) => {
  return useGetAllBlogs(
    userId ? { user: userId } : {}
  );
};


/* ===================
   MUTATIONS
======================= */

// Create Blog
export const useCreateBlog = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createBlog,
    onSuccess: (data) => {
      console.log("Hook onSuccess data:", data);
      queryClient.invalidateQueries(["blogs"]);
    },
  });
};

// Update Blog
export const useUpdateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBlog,
    onSuccess: () => {
      queryClient.invalidateQueries(["blogs"]);
    },
  });
}

// Delete Blog
export const useDeleteBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
    onError: (error) => {
      console.error(
        error.response?.data?.message || error.message || "Delete failed"
      );
    },
  });
};

