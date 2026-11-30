

import React from 'react'
import {useNavigate } from "react-router-dom"
import toast from "react-hot-toast";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { useCreateCategory, useGetAllCategories,  useDeleteCategory }  from "../tanstack/queries/categoryQueries";

const ManageCategories = () => {
const navigate = useNavigate();
   
// Get categories
const { data: categories = [], isLoading } = useGetAllCategories();

// Create category mutation
const { mutate, isLoading: isCreating } = useCreateCategory();


// Delete Category
const { mutate: deleteCategory } = useDeleteCategory();


const handleCategoryDelete = (id) => {
  if (confirm("Delete this category?")) {
    deleteCategory(id);
  }
};


  const handleCreateNewCategory = () => {
    console.log("Creating category...");
  
    mutate(undefined, {
      onSuccess: (data) => {
        console.log("onSuccess called with:", data);
        
        if (!data) {
          console.log("ERROR: data is undefined!");
          toast.error("Category created but no data returned");
          return;
        }
        
        console.log("Category created:", data);
        toast.success("Draft Category created");
        
        if (data.slug) {
          navigate(`/profile/Categories/edit/${data.slug}`, { state: { category: data } });    
        } else {
          toast.error("Category created but slug is missing"); 
        }
      },
      onError: (error) => {
        console.log("Mutation failed:", error);

      // Use the server error message if it exists
      const message =
      error.response?.data?.message || error.message || "Failed to create category";

        toast.error(message);
      },
    });
  }

  return (
    <div className="p-4 space-y-8">
    {/* USERS SECTION */}
      <section>
      <div className='flex items-center justify-between mb-3'>
      <h2 className="text-xl mb-2 textcol">Manage Category</h2>
         <button
           disabled={isLoading}
           onClick={handleCreateNewCategory}
           class="font-semibold py-2 px-4 rounded buttoncol cursor-pointer">

             {isCreating ? "Creating..." : "Add Category"}
         </button>
      </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-700">
            <thead className="bg-gray-800 text-left">
              <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Slug</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
                {categories.map((category) => (
                  <tr className="border-t border-gray-700">
                    <td className="px-4 py-2">{category.name}</td>
                    <td className="px-4 py-2"> {category.slug}</td>
                    <td className="px-4 py-2"> {category.description}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                         onClick={() => 
                          navigate(`/profile/categories/edit/${category.slug}`, { state: { category } })
                        }
                        className="px-2 py-1 bg-yellow-500 rounded text-black cursor-pointer">
                         <FaRegEdit />
                      </button>
                      <button onClick={() => handleCategoryDelete(category.slug)} 
                      
                      className="px-2 py-1 bg-red-600 rounded text-white cursor-pointer">
                        <FaRegTrashCan />
                      </button>
                    </td>
                  </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </section>
      </div>
  )
}

export default ManageCategories;
