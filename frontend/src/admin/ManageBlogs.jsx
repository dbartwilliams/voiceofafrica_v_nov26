import React from "react";
import {
  useCreateBlog,
  useDeleteBlog,
  useGetAllBlogs,
} from "../tanstack/queries/blogQueries";
import { getBlogImagePath } from "../util/imageKitHelper";
import Image from "../components/Image";
import { FaRegTrashCan, FaPenToSquare } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const statusColor = {
  draft: "bg-gray-500",
  review: "bg-yellow-500",
  published: "bg-green-500",
  archived: "bg-red-500",
};

const ManageBlogs = () => {
 
  const navigate = useNavigate();

  // Fetch all blogs
  const { data: blogs = [], isLoading, error } = useGetAllBlogs({});

  // Create blog
  const { mutate: createBlog, isLoading: isCreating } = useCreateBlog();

  // Delete blog
  const { mutate: deleteBlog, isPending } = useDeleteBlog();



const handleCreateNewBlog = () => {
  console.log("Creating blog...");
  
  createBlog(undefined, {
    onSuccess: (data) => {
      console.log("onSuccess called with:", data); 
      
      if (!data) {
        console.log("ERROR: data is undefined!");
        toast.error("Blog created but no data returned");
        return;
      }
      
      console.log("Blog created:", data);
      toast.success("Draft blog created");
      
      if (data.slug) {
        navigate(`/profile/blogs/edit/${data.slug}`, { state: { blog: data } });    
      } else {
        toast.error("Blog created but slug is missing"); 
      }
    },
    onError: (error) => {
      console.log("Mutation failed:", error);
      toast.error("Failed to create blog");
    },
  });
};

  if (isLoading) return <p>Loading blogs...</p>;
  if (error) return <p>Error loading blogs</p>;


  return (


    <div className="p-4 space-y-8">


    {/* USERS SECTION */}
   
      <section>
       <div className='flex items-center justify-between mb-3'>
        <h2 className="text-xl mb-2 textcol">Manage Blogs</h2>
         
          <button
            disabled={isLoading}
            onClick={handleCreateNewBlog}
            class="font-semibold py-2 px-4 rounded buttoncol cursor-pointer">

              {isCreating ? "Creating..." : "Add Blog"}
          </button>
      </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-700">
            <thead className="bg-gray-800 text-left text-[12px]">
              <tr className='uppercase'>
                <th className="px-2 py-2">Img</th>
                <th className="px-2 py-2">Title</th>
                <th className="px-2 py-2">PublishNr</th>
                <th className="px-2 py-2">Category</th>
                <th className="px-2 py-2">CreateAt</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 text-left text-[12px]">
              {blogs.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-2  uppercase">
                    <h1 className='m-2 text-2xl text-gray-500'>No blogs found</h1>
                  </td>
                </tr>
              )}


              {blogs.map((blog) => (
                <tr
                  key={blog._id}
                  className="border-t border-gray-700"
                >
                  <td className="px-2 py-2">
                    <Image src={getBlogImagePath(blog.img)}
                      alt="blog.title"
                      className="h-12 w-12 rounded object-cover"
                    />
                  </td>

                  <td className="px-2 py-2">
                    {blog.title.length > 72 ? blog.title.slice(0, 72) + "…" : blog.title}
                  </td>

                  {/* <td className="px-2 py-2">
                    {blog.title}
                  </td> */}

                  <td className="px-2 py-2">
                    {blog.publishNr}
                  </td>

                  <td className="px-2 py-2">
                     {blog.categories?.[0]?.name || "Uncategorised"}
                  </td>

                  <td className="px-2 py-2">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </td>



                  <td className="px-2 py-2">
                    <div className="flex items-center gap-2">
                      {/* Status text */}
                      <span className="text-sm font-medium capitalize">
                        {blog.status}
                      </span>

                      <span
                        className={`w-3 h-3 rounded-full
                          ${statusColor[blog.status] || "bg-gray-400"}
                        `}
                      />
                    </div>
                  </td>

 
                  <td className="px-2 py-2 flex gap-3">
                    <button
                      onClick={() =>
                        navigate(`/profile/blogs/edit/${blog.slug}`, { state: { blog } })
                      }

                      className="px-2 py-2 bg-yellow-500 rounded text-black cursor-pointer hover:bg-yellow-300"
                    >
                      <FaPenToSquare />
                    </button>

                    <button 
                     onClick={() => deleteBlog(blog.slug)}
                     disabled={isPending}
                    className="px-2 py-1 bg-red-600 rounded text-white cursor-pointer hover:bg-red-400">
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

export default ManageBlogs;
