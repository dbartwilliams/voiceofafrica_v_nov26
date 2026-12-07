import React from 'react'
import Image from '../components/Image';
import { formatDistanceToNow } from 'date-fns';
import { getBlogImagePath, getAvatarPath } from '../util/imageKitHelper';
import { Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import {truncateHtml} from "../util/truncateHtml";

const BlogCard = ({ blog }) => {
    // Safety check: if blog is missing, don't render
    if (!blog) return null;



  return (

    <section className="w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 ">

        {/* Glass Container */}
        <div className="mx-auto w-full backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 sm:p-8 md:p-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">

            {/* Image */}
            <div className="w-full lg:w-1/2 overflow-hidden rounded-lg">
              <Image
                src={getBlogImagePath(blog.img)}
                alt="BlogImg"
                className="w-full max-w-full h-90 object-cover"
              />
            </div>

            {/* Text Content area*/}
              <div className="w-full lg:w-1/2 flex flex-col justify-between">

              {/* ---------- TOP: Title + Body ---------- */}

              <div>
                {/* Blog Title */}

                <Link to={`/blog/${blog.slug}`}>
                <h1 className="text-lg sm:text-[22px] md:text-[22px] font-semibold text-[#5eeccc]
                hover:text-[#1be415] mb-2 sm:mb-3 uppercase">
                {blog.title}
                </h1>
                </Link>

                {/* Blog Body (max 280 chars) */}
                <p
                  className="blog-content text-base sm:text-[22px] text-gray-300 mb-6 sm:mb-8 line-clamp-4
                  prose prose-invert prose-sm max-w-none
                  prose-p:my-3 prose-br:block"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(truncateHtml(blog.caption, 286)),
                    }}
                  />
              </div>

              {/* ---------- BOTTOM: Author + Meta ---------- */}
              <div className="flex items-end justify-between mt-auto border-t border-gray-800">

                {/* LEFT: Author image + name + date */}
                <div className="flex items-center gap-3 mt-2">
                    <Link to={`/blogs/user/${blog.user?._id}`}>
                      <Image
                        src={getAvatarPath(blog.userAvatar)}
                        alt="Author"
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    </Link>

                  <div>
                    <Link to={`/blogs/user/${blog.user?._id}`}>
                        <p className="text-sm font-semibold text-[#5eeccc] hover:text-[#1be415] transition">
                          {blog.user?.name || "Unknown author"}
                        </p>
                    </Link>

                    <p className="text-xs text-gray-400 mt-2">
                    ⏰ {formatDistanceToNow(new Date(blog.createdAt), { addSuffix: true })}
                      </p>
                  </div>
                </div>

                {/* RIGHT: Read-more link + views */}
                <div className="flex items-center gap-4 text-sm text-gray-300">
                  <Link
                    to={`/blog/${blog.slug}`}
                    className="text-[#5eeccc] hover:text-[#1be415] transition"
                  >
                     ✍️ Read More
                  </Link>
                  <span className="flex items-center text-[#5eeccc] gap-1">
                  👁️ {blog.visits} views
                  </span>
                </div>

              </div>
              </div>
          </div>
        </div>

      </div>
    </section>
  );
};
export default BlogCard;