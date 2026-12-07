import React from "react";
import SocialShareButtons from "../layout/SocialShareButtons";
import Image from '../components/Image';
import { formatDistanceToNow } from 'date-fns';
import { Link, useParams } from "react-router-dom";
import { useGetSingleBlog } from "../tanstack/queries/blogQueries";
import { getBlogImagePath, getAvatarPath, getSiteImagePath } from "../util/imageKitHelper";
import SingleBlogCat from "../pages/SingleBlogCat";
import DOMPurify from 'dompurify';
import { useAuthStore } from "../store/authStore";
import BlogInteractions from "../components/BlogInteractions";




const SingleBlog = () => {
    const { slug } = useParams();
    const { user, isAuthenticated, authResolved } = useAuthStore();


     // ✅ Single blog
  const { data: blog, isLoading: blogLoading, error: blogError } = useGetSingleBlog(slug);


  // ✅ Loading & error handling
  if (blogLoading) return <p>Loading...</p>;
if (blogError) return <p>Error loading blog</p>;
if (!blog) return <p>Blog not found</p>;


  return (
    <section className="w-full overflow-x-hidden mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Glass Container */}
        <div className="backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 
                        rounded-md shadow-xl p-6 sm:p-8 md:p-12 ">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

            {/* ================= LEFT: Categories ================= */}
            <aside className="lg:col-span-4">
             
            <div className="sticky top-24">
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-4">
                Categories
                </h3>
 
                <div className="flex flex-wrap lg:flex-col gap-3  p-3 rounded-md">
                <SingleBlogCat/>

                <div className="flex flex-col items-center w-full mt-10">
                  <h1 className="mb-4 text-lg text-[#5eeccc] tracking-widest w-75 wrap-break-word">
                  Black women are the structural root of humanity and the inheritance of the Mitochondrial Eve DNA, the carriers of the only unbroken genetic line. Mother earth will not survive without black women.
                  </h1>

                  <Image
                    src={getSiteImagePath("HeroImg4.png")}
                    alt="adv" 
                    className="w-75 h-50 rounded shadow-md object-cover"
                  />
                </div>

                </div>
            </div>

            <div className="mt-20">
                <SocialShareButtons />
            </div>
            </aside>

            {/* ================= RIGHT: Blog Content ================= */}
            <article className="lg:col-span-8">

                <h1 className="text-xs text-gray-500 mb-2 uppercase">
                    Blog Pubishing Nr: {blog.publishNr}
                </h1>

              {/* Hero Image */}
              {blog.img && (
                <div className="mb-8 overflow-hidden rounded-lg">
                  <Image
                    src={getBlogImagePath(blog.img)}
                    alt={blog.title}
                    className="w-full h-[450px] object-cover rounded-xl transition-transform 
                      duration-500 ease-in-out transform hover:scale-105"
                  />
                </div>
              )}

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-3xl font-semibold 
                             text-[#5eeccc] mb-4">
                {blog.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-8 border-b border-gray-800 pb-6">

                <Link to={`/blogs/user/${blog.user?._id}`} className="flex items-center gap-3">
                  <Image
                    src={getAvatarPath(blog.userAvatar)}
                    alt={blog.user?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />

                  <div>
                    <p className="text-sm font-semibold text-[#5eeccc] hover:text-[#1be415]">
                      {blog.user?.name || "Unknown author"}
                    </p>
                    <p className="text-xs text-gray-400">
                      ⏰ {formatDistanceToNow(new Date(blog.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </Link>

                {/* Status badge (optional but nice for roles) */}
                <div className="flex flex-wrap items-center gap-2 mb-4 ml-auto">
                {/* Category badge */}
                {blog.categories?.map(cat => (
                    <span
                    key={cat._id}
                    className="inline-block text-sm font-semibold border border-gray-700 px-3 py-1 rounded uppercase"
                    >
                    {cat.name}
                    </span>
                ))}

                {/* Status badge */}
                {blog.status && (
                    <span
                    className={`px-3 py-1 rounded text-xs font-semibold uppercase
                        ${
                        blog.status === "published"
                            ? "bg-green-500/20 text-green-400"
                            : blog.status === "draft"
                            ? "bg-yellow-500/10 text-yellow-400"
                            : blog.status === "review"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-gray-500/10 text-gray-400"
                        }`}
                    >
                    {blog.status}
                    </span>
                )}
                </div>
              </div>

              {/* Blog Body */}
              <div
                  className="blog-content prose prose-invert prose-lg max-w-none
                            prose-headings:text-[#5eeccc]
                            prose-a:text-[#5eeccc] hover:prose-a:text-[#1be415]
                            prose-strong:text-gray-200"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(blog.body),
                  }}
                />

                {/* comments and likes */}
                 {/* Add the component here */}
                 {/* {isAuthenticated && ( */}
                 <BlogInteractions 
                      blogId={blog._id} 
                      user={user}
                      isAuthenticated={isAuthenticated}
                      authResolved={authResolved}
                    />
                 {/* )} */}
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleBlog;





