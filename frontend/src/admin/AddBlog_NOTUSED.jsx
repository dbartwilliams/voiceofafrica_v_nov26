import React, { useState, useEffect } from "react";
import { FiPlus, FiUploadCloud } from "react-icons/fi";

const AddBlog = ({ blog, onSubmit, isBusy }) => {
  // ---------- Initial state ----------
  const [title, setTitle] = useState(blog?.title || "Replace this with your blog title");
  const [caption, setCaption] = useState(blog?.caption || "Add a caption");
  const [slug, setSlug] = useState(blog?.slug || "");
  const [body, setBody] = useState(blog?.body || "Add a body");
  const [categories, setCategories] = useState(blog?.categories || []);
  const [author, setAuthor] = useState(blog?.user || "");
  const [preview, setPreview] = useState(blog?.img || "blog_avatar.png");
  const [status, setStatus] = useState(blog?.status || "draft");

  // ---------- Derived slug ----------
  useEffect(() => {
    if (!slug && title) {
      const generatedSlug = title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
      setSlug(generatedSlug);
    }
  }, [title, slug]);

  // ---------- Image drop ----------
  const onDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // ---------- Form submit ----------
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      caption,
      slug,
      body,
      img: preview,
      user: author,
      categories,
      status,
    });
  };

  // ---------- Dummy category list (replace with API later) ----------
  const allCats = ["Tech", "Design", "Business", "Lifestyle", "Travel"];

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-6 space-y-6 text-gray-200">
      {/* Title + Caption */}
      <div className="grid md:grid-cols-2 gap-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Title"
          className="mt-1 w-full rounded bg-gray-800 border border-gray-800 px-4 py-2 outline-gray-800"
        />
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          required
          placeholder="Caption"
          className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2"
        />
      </div>

      {/* Slug */}
      <input
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        required
        placeholder="Slug"
        className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2 font-mono text-sm"
      />

      {/* Body */}
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
        rows={10}
        placeholder="Body"
        className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2"
      />

      {/* Image drop */}
      <div
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        className="mt-1 border-2 border-dashed border-gray-600 rounded-lg p-6 text-center hover:border-green-500 transition"
      >
        {preview ? (
          <img src={preview} alt="Preview" className="max-h-64 mx-auto rounded" />
        ) : (
          <div className="flex flex-col items-center gap-2">
            <FiUploadCloud className="text-3xl" />
            <span>Drop an image or click to select</span>
          </div>
        )}
      </div>

      {/* Author */}
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
        className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2"
      />

      {/* Categories */}
      <div>
        <span className="text-sm font-medium">Categories</span>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {allCats.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={categories.includes(cat)}
                onChange={(e) =>
                  setCategories(
                    e.target.checked
                      ? [...categories, cat]
                      : categories.filter((c) => c !== cat)
                  )
                }
                className="h-4 w-4 rounded border-gray-600 bg-gray-800 text-green-500 focus:ring-green-500"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Status */}
      <label className="block">
        <span className="text-sm font-medium">Status</span>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="mt-1 w-full rounded bg-gray-800 border border-gray-700 px-4 py-2"
        >
          <option value="draft">Draft</option>
          <option value="review">Review</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </label>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isBusy}
        className="inline-flex items-center gap-2 px-5 py-2 rounded buttoncol disabled:opacity-50"
      >
        <FiPlus />
        {blog ? "Update blog" : "Create blog"}
      </button>
    </form>
  );
};

export default AddBlog;
