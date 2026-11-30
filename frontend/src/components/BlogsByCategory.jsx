import React from "react";
import BlogCard from "../pages/BlogCard";
// import { useGetBlogByCategory } from "../hooks/useGetBlogByCategory";
import {useGetBlogByCategory} from "../tanstack/queries/blogQueries";
import { useParams, Link } from "react-router-dom";

const humanizeSlug = (slug) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const BlogsByCategory = () => {
  const { slug } = useParams();

  const {
    data: blogsByCategory = [],
    isLoading,
    error,
  } = useGetBlogByCategory(slug);

  if (isLoading) return <p>Loading blogs...</p>;
  if (error) return <p>Error loading blogs</p>;

  // ✅ Derive category name safely
  const categoryName =
    blogsByCategory[0]?.categories?.find((cat) => cat.slug === slug)?.name ||
    humanizeSlug(slug);

  return (
    <div className="mb-4 py-4 mt-20">

      <h1 className="text-base font-semibold mb-4 ml-60">
        Welcome to Category:{" "}
        <span className="text-teal-400">{categoryName}</span>
      </h1>

      {blogsByCategory.length === 0 ? (
        <div className="flex flex-col items-center gap-4">
          <p className="text-2xl text-gray-500 text-center">
            There are no blogs yet published in this category.
          </p>

          <Link to="/"
            className="text-[#5eeccc] hover:text-[#1be415] font-medium 
                      underline-offset-4 transition">
            Go back home →
          </Link>
        </div>
        ) : (
          <div className="flex flex-col gap-8 lg:gap-4">
            {blogsByCategory.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
            </div>
          );
        };

export default BlogsByCategory;
