import React, { useState } from 'react'
import { FiPlus } from 'react-icons/fi';
import { toast } from "react-hot-toast";
import { useLocation,  useNavigate } from "react-router-dom";
import {  useUpdateCategory } from "../tanstack/queries/categoryQueries"

const EditCategory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const category = location.state?.category; 

    /* ---------- initial state ---------- */
    const [name, setName] = useState(category?.name || "");
    const [description, setDescription] = useState(category?.description || "");
    const [isUpdating, setIsUpdating] = useState(false);

    const { mutateAsync: updateCategory } = useUpdateCategory();

    const handleUpdateCategory = async (e) => { 
      e.preventDefault();
      setIsUpdating(true);
    
      try {    
        await updateCategory({
          slug: category.slug,   // ✅ REQUIRED
          name,
          description,
        });

        toast.success("Category updated successfully!"); // <-- your toast message

        navigate("/profile/categories");
      } catch (err) {
        console.error(err);
        toast.error("Oops! Could not update category."); // <-- optional error toast
      } finally {
        setIsUpdating(false);
      }
    };


  return (
    <form  
      onSubmit={handleUpdateCategory}
      className="max-w-4xl mx-auto p-6 space-y-6 text-gray-200">
      {/* Title + Caption ------------------------------------------------- */}
      <div className="grid md:grid-cols-2 gap-4">
        <label className="block">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Name"
            className="mt-1 w-full rounded bg-gray-800 border border-gray-800  
            px-4 py-2 outline-gray-800" 
          />
        </label>
      </div>

      {/*Description ----------------------------------------------------- */}
      <label className="block">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={10}
          className="mt-1 w-full rounded h-20 bg-gray-800 border border-gray-700  resize-none
          px-4 py-2" placeholder="description"
        />
      </label>


      {/* Submit -------------------------------------------------------- */}
      <div>
      <button
        disabled={isUpdating}
        className="inline-flex items-center gap-2 px-5 py-2 rounded buttoncol disabled:opacity-50"
      >
        <FiPlus />
        {isUpdating ? 'Updating…' : 'Update Category'}
      </button>
      </div>
    </form>
  );
}

export default EditCategory