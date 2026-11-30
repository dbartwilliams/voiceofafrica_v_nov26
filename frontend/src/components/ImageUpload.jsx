import React, { useState } from 'react';
import { FiUploadCloud, FiX } from 'react-icons/fi';

export default function ImageUpload({ onFileSelect }) {
  const [preview, setPreview] = useState(null);   // object URL

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);        // show preview
    onFileSelect(file);           // send file to parent
  };

  const remove = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    onFileSelect(null);
  };

  return (
    <>
      <input
        id="upload"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
      />

      {!preview ? (
        <label
          htmlFor="upload"
          className="
            inline-flex items-center gap-2
            border-2 border-dashed border-gray-600
            rounded py-2 px-4 w-full cursor-pointer
            hover:border-gray-400 transition
          "
        >
          <FiUploadCloud className="text-xl text-gray-300" />
          <span className="text-gray-300">Preview and Upload image</span>
        </label>
      ) : (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="preview"
            className="w-full max-w-sm h-auto rounded object-cover border border-gray-600 mb-2"
          />
          <button
            type="button"
            onClick={remove}
            className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full p-1 cursor-pointer"
          >
            <FiX />
          </button>
        </div>
      )}
    </>
  );
}


