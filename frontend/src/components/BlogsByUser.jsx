import React from "react";
import BlogCard from "../pages/BlogCard";
// import { useGetBlogByUser } from "../hooks/useGetBlogByUser";
import {useGetBlogByUser} from "../tanstack/queries/blogQueries";
import { useParams, Link } from "react-router-dom";

// Optional helper (nice UX if name missing)
const humanizeName = (name = "") =>
  name.replace(/\b\w/g, (c) => c.toUpperCase());

const BlogsByUser = () => {
  const { userId } = useParams();

  const {
    data: blogsByUser = [],
    isLoading,
    error,
  } = useGetBlogByUser(userId);

  if (isLoading) return <p>Loading blogs...</p>;
  if (error) return <p>Error loading blogs</p>;

  // ✅ Derive author name safely
  const authorName =
    blogsByUser[0]?.user?.name ||
    blogsByUser[0]?.user?.username ||
    "This author";

  return (
    <div className="mb-4 py-4 mt-20">

      <h1 className="text-base font-semibold mb-4 ml-60">
        Blogs by{" "}
        <span className="text-teal-400">
          {humanizeName(authorName)}
        </span>
      </h1>

      {blogsByUser.length === 0 ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-2xl text-gray-500 text-center">
            This user has not published any blogs yet.
          </p>

          <Link
            to="/"
            className="text-[#5eeccc] hover:text-[#1be415] font-medium
                       underline-offset-4 transition"
          >
            Go back home →
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8 lg:gap-4">
          {blogsByUser.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BlogsByUser;
