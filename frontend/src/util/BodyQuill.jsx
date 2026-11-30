// CaptionQuill.jsx

import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


export default function BodyQuill({ value, onChange }) {
    return (
      <div className="
            caption-quill
              rounded-md
              mt-4 mb-4
              [&_.ql-container]:[border:0]
              [&_.ql-toolbar]:[border:0]
              [&_.ql-editor]:text-gray-100 !
              [&_.ql-editor]:text-base
              [&_.ql-editor.ql-blank::before]:text-gray-400
              [&_.ql-editor::selection]:[background:#374151]
              [&_.ql-editor::-moz-selection]:[background:#374151]
              [&_.ql-editor_h3]:text-[#5eeccc]
            ">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          placeholder="Body"
          modules={{ toolbar: true }}
        />
      </div>
    );
  }
