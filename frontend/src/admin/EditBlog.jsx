import React, { useEffect, useState } from "react";
import { FiPlus, FiUploadCloud } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";
import { useGetAllCategories } from "../tanstack/queries/categoryQueries";
import { useUpdateBlog } from "../tanstack/queries/blogQueries";
import { getBlogImagePath } from "../util/imageKitHelper";
import Image from "../components/Image";
import { toast } from "react-hot-toast";

import CaptionQuill from "../util/CaptionQuill";
import BodyQuill from "../util/BodyQuill";
import ImageUpload from "../components/ImageUpload";


const EditBlog = () => {
  const location = useLocation();
  const blog = location.state?.blog;
  const navigate = useNavigate();

  // Categories
  const { data: allCats = [] } = useGetAllCategories();
  const [categoryId, setCategoryId] = useState("");

  // Update blog mutation
  const { mutateAsync: updateBlogMutate } = useUpdateBlog();

  // Blog state
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("draft");
  const [publishNr, setPublishNr] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const handleFileSelect = (file) => {
    setSelectedFile(file); // store in state
  };

  useEffect(() => {
    if (blog) {
      setTitle(blog.title || "");
      setCaption(blog.caption || "");
      setBody(blog.body || "");  // This fixes the Quill editor!
      setStatus(blog.status || "draft");
      setPublishNr(blog.publishNr || "");
      if (blog.categories?.length) {
        setCategoryId(blog.categories[0]._id);
      }
    }
  }, [blog]);  // Runs whenever blog changes


  // Update blog
  const handleUpdateBlog = async (e) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      // Prepare data
      // const blogData = {
      const payload = {
        slug: blog.slug,
        title,
        caption,
        body,
        img: blog.img?.trim(),   // ← keep this one
        status, // ✅ send the string status instead of isPublished
         ...(categoryId && { categories: [categoryId] }),
      };

      // image
      let blogData;
        if (selectedFile) {
          // ------ multipart ------
          const fd = new FormData();
          fd.append('image', selectedFile); // must match multer field-name
          Object.entries(payload).forEach(([k, v]) => fd.append(k, v));
          blogData = fd;
        } else {
          // ------ json ------
          blogData = { slug: blog.slug, ...payload };
        }
      // end image

      await updateBlogMutate({
        slug: blog.slug,
        data: blogData,
      });
    
      toast.success("Blog updated successfully!");
      navigate("/profile/blogs");
    } catch (err) {
      console.error(err);
      toast.error("Oops! Could not update blog.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl mb-2 textcol">Update Blog</h2>
      </div>

      <form
        onSubmit={handleUpdateBlog}
        className="max-w-4xl mx-auto p-6 space-y-6 text-gray-200"
      >
        {/* Title + Publish Nr */}
        <div className="grid md:grid-cols-5 gap-4">
          <label className="block md:col-span-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2 font-mono text-sm"
              placeholder="Title"
            />
          </label>
          <label className="block">
            <input
              readOnly
              value={publishNr}
              onChange={(e) => setPublishNr(e.target.value)} 
              className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2 font-mono text-sm"
              placeholder="Publish Number"
            />
          </label>
        </div>

        {/* Caption */}
        <div className="mb-3">
          <CaptionQuill value={caption} onChange={setCaption} />
        </div>

        {/* Body */}
        <div className="mb-3">
          <BodyQuill value={body} onChange={setBody} />
        </div>

        {/* Current Blog Image*/}
        <div className="grid md:grid-cols-2 gap-4 items-start">
          {/* Left: Image preview and upload */}
          <div>
            <span className="mb-1 block">Current blog Image:</span>
            <Image
              src={getBlogImagePath(blog?.img)}
              alt="Blog"
              className="w-full max-w-sm h-auto rounded object-cover border border-gray-600 mb-2"
            />

            {/* New Image preview and  upload*/}
            <ImageUpload onFileSelect={handleFileSelect} />
          </div>

          {/* Right: Category + Publish */}
          <div>
            <label className="mb-1 block">Select blog category:</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="bg-gray-600 p-2 w-full rounded"
            >
              <option value="">-- Assign a blog category --</option>
              {allCats.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <label className="block mt-4">
              <span className="font-medium mb-1 inline-block">Status</span>
              <select
                value={status} // state variable, e.g., useState(blog.status)
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-600 rounded px-3 py-2"
              >
                <option value="draft">Draft</option>
                <option value="review">Review</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </label>
          </div>
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            disabled={isUpdating}
            className="inline-flex items-center gap-2 px-5 py-2 rounded buttoncol cursor-pointer disabled:opacity-50 w-full"
          >
            <FiPlus />
            {isUpdating ? "Updating…" : "Update Blog"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBlog;
