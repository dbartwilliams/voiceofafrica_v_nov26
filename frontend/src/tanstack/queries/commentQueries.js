import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCommentsByBlog,
  createComment,
  deleteComment,
  toggleLikeComment,
} from "../api/comment";


// GET COMMENTS
export const useComments = (blogId) =>
  useQuery({
    queryKey: ["comments", blogId],
    queryFn: () => getCommentsByBlog(blogId),
    enabled: !!blogId,
  });


// CREATE COMMENT
export const useCreateComment = (blogId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", blogId]);
    },
  });
};


// DELETE COMMENT
export const useDeleteComment = (blogId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteComment,
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", blogId]);
    },
  });
};


// LIKE COMMENT
export const useLikeComment = (blogId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleLikeComment,
    onSuccess: (data) => {
      
      console.log('Like toggled:', data);
      queryClient.invalidateQueries({ queryKey: ["comments", blogId] });
    },
    onError: (error) => {
      console.error('Like failed:', error);
    },
  });
};