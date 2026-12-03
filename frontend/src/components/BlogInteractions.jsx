import React, { useState, useRef, useEffect } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaReply, FaRegHeart, FaTrash } from "react-icons/fa";
import { Link,useNavigate } from "react-router-dom";
import Image from '../components/Image';
import { getAvatarPath } from '../util/imageKitHelper';


import {
  useComments,
  useCreateComment,
  useDeleteComment,
  useLikeComment,
} from "../tanstack/queries/commentQueries";

const BlogInteractions = ({ blogId, user, isAuthenticated, authResolved }) => {
  const [newComment, setNewComment] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [replyContent, setReplyContent] = useState("");
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [likedCommentId, setLikedCommentId] = useState(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  /* =========================
     TANSTACK HOOKS
  ========================== */
  const { data: comments = [], isLoading } = useComments(blogId);
  const createCommentMutation = useCreateComment(blogId);
  const deleteCommentMutation = useDeleteComment(blogId);
  const likeCommentMutation = useLikeComment(blogId);



  /* =========================
     CLOSE DROPDOWN ON OUTSIDE CLICK
  ========================== */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* =========================
     HELPERS
  ========================== */
  const formatDate = (dateString, now = new Date()) => {
    const date = new Date(dateString);
    const diff = (now.getTime() - date.getTime()) / 1000;

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;

    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalComments = comments.reduce(
    (acc, c) => acc + 1 + (c.replies?.length || 0),
    0
  );

  /* =========================
     ACTIONS
  ========================== */
  const submitComment = (e, parentId = null) => {
    e.preventDefault();
    if (!isAuthenticated) return;

    const content = parentId ? replyContent : newComment;
    if (!content.trim()) return;

    createCommentMutation.mutate(
      { blogId, content, parentId },
      {
        onSuccess: () => {
          setNewComment("");
          setReplyContent("");
          setReplyTo(null);
        },
      }
    );
  };

  const deleteComment = (commentId) => {
    if (!window.confirm("Delete this comment?")) return;
    deleteCommentMutation.mutate(commentId);
    setActiveDropdown(null);
  };

  const toggleLike = (commentId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
  };

   // Prevent double-clicks on the same comment
   if (likeCommentMutation.isPending && likedCommentId === commentId) return;

   // Set which comment is being liked (for loading state)
   setLikedCommentId(commentId);

   likeCommentMutation.mutate(commentId, {
    onSettled: () => {
      // Clear loading state whether success or error
      setLikedCommentId(null);
    }
  });
};

  /* =========================
     LOADING STATE
  ========================== */
  if (!authResolved || isLoading) {
    return (
      <section className="w-full px-4 mt-10 animate-pulse">
        <div className="h-6 w-40 bg-gray-800 rounded mb-6" />
        <div className="h-32 bg-gray-800/50 rounded-lg" />
      </section>
    );
  }

  return (
    <section className="w-full px-4 mt-10 pb-10">
      {/* HEADER */}
      <h2 className="text-lg lg:text-2xl font-bold text-white mb-6">
        Discussion ({totalComments})
      </h2>

      {/* COMMENT FORM */}
      {isAuthenticated ? (
        <form onSubmit={submitComment} className="mb-8">
          <textarea
            rows="4"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="w-full p-3 bg-gray-800/50 border border-gray-700 rounded-lg text-gray-200 resize-none"
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              {newComment.length}/1000
            </span>
            <button
              disabled={createCommentMutation.isPending}
              className="buttoncol px-6 py-2 rounded font-bold disabled:opacity-50"
            >
              {createCommentMutation.isPending ? "Posting…" : "Submit"}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-8 p-6 border border-gray-700 rounded-lg text-center">
          <p className="text-gray-400 mb-3">Join the conversation</p>
          <Link to="/login" className="buttoncol px-4 py-2 rounded">
            Sign in
          </Link>
        </div>
      )}

      {/* COMMENTS */}
      <div className="space-y-6">
        {comments.length === 0 && (
          <div className="text-center py-10 border border-dashed border-gray-700 rounded-lg">
            <p className="text-gray-500">No comments yet</p>
          </div>
        )}

        {comments.map((comment) => (
          <div key={comment._id}>
            {/* MAIN COMMENT */}
            <article className="p-6 border border-gray-800 bg-gray-900/30 rounded-lg">
              <footer className="flex justify-between mb-3">
                <div className="flex items-center gap-3">
                <Image
                      src={getAvatarPath(comment.user?.userAvatar)}
                      alt={comment.user?.name}
                      className="w-8 h-8 rounded-full object-cover"
                      />
                  <div>
                    <p className="text-white font-semibold">
                      {comment.user?.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(comment.createdAt)}
                    </p>
                  </div>
                </div>

                {/* DROPDOWN */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === comment._id ? null : comment._id
                      )
                    }
                    className="p-2 text-gray-400 hover:text-white"
                  >
                    <BsThreeDots />
                  </button>

                  {activeDropdown === comment._id &&
                    user?._id === comment.user?._id && (
                      <div className="absolute right-0 mt-2 bg-gray-800 border border-gray-700 rounded shadow-lg">
                        <button
                          onClick={() => deleteComment(comment._id)}
                          className="px-4 py-2 text-sm text-red-400 hover:bg-gray-700 flex items-center gap-2"
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    )}
                </div>
              </footer>

              <p className="text-gray-300">{comment.content}</p>

              <div className="flex gap-6 mt-4">
                <button
                  onClick={() => toggleLike(comment._id)}
                  className={`flex items-center gap-1 text-sm border
                    border-gray-700 rounded-full px-3 py-1 ${
                    comment.likes?.includes(user?._id)
                      ? "text-red-500"
                      : "text-gray-400 hover:text-red-400"
                  }`}
                >
                  <FaRegHeart  />
                  {comment.likes?.length || ""}
                </button>

                {isAuthenticated && (
                  <button
                    onClick={() =>
                      setReplyTo(replyTo === comment._id ? null : comment._id)
                    }
                    className="flex items-center justify-cente gap-2 text-sm text-gray-400 hover:text-[#5eeccc] border
                    border-gray-700 rounded-full px-3 py-1"
                  >
                    <FaReply /> Reply
                  </button>
                )}
              </div>

              {/* REPLY FORM */}
              {replyTo === comment._id && (
                <form
                  onSubmit={(e) => submitComment(e, comment._id)}
                  className="mt-4 pl-4 border-l border-[#5eeccc]"
                >
                  <textarea
                    rows="3"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-sm resize-none"
                    placeholder="Write a reply..."
                  />
                  <div className="flex justify-end gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setReplyTo(null)}
                      className="text-sm text-gray-400 px-4 py-1 rounded cancelbutton"
                    >
                      Cancel
                    </button>
                    <button className="buttoncol text-black px-4 py-1 rounded font-bold">
                      Reply
                    </button>
                  </div>
                </form>
              )}
            </article>

            {/* REPLIES */}
            {comment.replies?.length > 0 && (
              <div className="ml-8 mt-3 space-y-3">
                {comment.replies.map((reply) => (
                  <article
                    key={reply._id}
                    className="p-4 bg-gray-800/30 border border-gray-700 rounded"
                  >
                    <p className="text-sm text-white font-semibold">
                      {reply.user?.name}
                    </p>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatDate(reply.createdAt)}
                    </p>
                    <p className="text-gray-300 text-sm">{reply.content}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogInteractions;
