import React from 'react'
import { FiPlus } from 'react-icons/fi';


const AddCategory = () => {

  return (
    <form  className="max-w-4xl mx-auto p-6 space-y-6 text-gray-200">
      {/* Title + Caption -------------------------------------------------- */}
      <div className="grid md:grid-cols-2 gap-4">
        <label className="block">
          <input
            // value={title}
            // onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Title"
            className="mt-1 w-full rounded bg-gray-800 border border-gray-800  px-4 py-2 outline-gray-800" 
          />
        </label>
      </div>

      {/*Description ------------------------------------------------------------- */}
      <label className="block">
        <textarea
          // value={description}
          // onChange={(e) => setBody(e.target.value)}
          required
          rows={10}
          className="mt-1 w-full rounded h-20 bg-gray-800 border border-gray-700 focus:border-green-500 resize-none
          focus:ring-1 focus:ring-green-500 px-4 py-2" placeholder="description"
        />
      </label>


      {/* Submit ----------------------------------------------------------- */}
      <div>
      <button
        type="submit"
        // disabled={isBusy}
        className="inline-flex items-center gap-2 px-5 py-2 rounded buttoncol disabled:opacity-50"
      >
        <FiPlus />
          Create Category
      </button>
      </div>
    </form>
  );
}

export default AddCategory