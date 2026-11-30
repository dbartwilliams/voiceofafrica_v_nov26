
import React from "react";
import { Link } from "react-router-dom";
import { useGetAllCategories } from "../tanstack/queries/categoryQueries";
const HomeCat = () => {

  const { data: categories, isLoading, error } = useGetAllCategories();

  if (isLoading) return <p>Loading categories...</p>;
  if (error) return <p>Error loading categories</p>;
  if (!categories || categories.length === 0)
    return <p className="p-2 text-gray-500 text-sm">No categories found</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">


<div className="mx-auto w-full backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 sm:p-8 md:p-2 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {categories.map((cat) => (
             <Link key={cat._id} to={`/category/${cat.slug}`}
            className="px-2 py-3 rounded text-sm text-center 
              border border-gray-800 md:text-lgl text-gray-500 transition
              hover:bg-[#1be415] hover:text-black uppercase"
        >
             {cat.name} ({cat.count || 0})  {/* display blog count */}
            </Link>
        ))}
        </div>

</div>

    </div>
  );
};

export default HomeCat;