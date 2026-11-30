// SingleBlogCat.jsx  (or .tsx)
import React from "react";
import { Link } from "react-router-dom";
import { useGetAllCategories } from "../tanstack/queries/categoryQueries";
const SingleBlogCat = () => {
  const { data: categories, isLoading, error } = useGetAllCategories();

  if (isLoading) return <p>Loading categories…</p>;
  if (error)   return <p>Error loading categories</p>;
  if (!categories?.length)
    return <p className="p-2 text-gray-500 text-sm">No categories found</p>;

  return (
    <div className="w-full mx-auto px-3 py-2 sm:px-3 border rounded border-gray-700">
      {/* optional wrapper – delete if you don’t need the card look */}
        <ul className="divide-y divide-gray-700/50">
          {categories.map((cat) => (
            <li key={cat._id}>
              <Link
                to={`/category/${cat.slug}`}
                className="block px-3 py-3 text-sm text-gray-300
                         hover:bg-[#1be415] hover:text-black
                         transition rounded"
              >
                 {cat.name} ({cat.count || 0})  {/* display blog count */}
              </Link>
            </li>
          ))}
        </ul>
    </div>
  );
};

export default SingleBlogCat;