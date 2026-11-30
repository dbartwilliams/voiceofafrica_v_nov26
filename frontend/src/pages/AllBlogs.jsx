import { useState, useEffect } from 'react';
import BlogCard from './BlogCard';
import { useGetAllBlogs } from '../tanstack/queries/blogQueries';

const AllBlogs = () => {
  const { data, isLoading, error } = useGetAllBlogs({});
  const blogs = Array.isArray(data) ? data : [];   // <-- always an array
  const [visible, setVisible] = useState(3);
  const [node, setNode] = useState(null);

  useEffect(() => {
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && visible < blogs.length) {
          setVisible((v) => v + 3);
        }
      },
      { threshold: 1 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [visible, blogs.length, node]);

  if (isLoading) return <p>Loading blogs...</p>;
  if (error) return <p>Error loading blogs: {error.message}</p>;

  return (
    <div className="mb-4 py-4">
      <div className="flex flex-col gap-8 lg:gap-4">
        {blogs.slice(0, visible).map((blog) => (
          <div key={blog._id} className="flex flex-col lg:flex-row gap-2 lg:gap-4">
            <BlogCard blog={blog} />
          </div>
        ))}
      </div>
      {visible < blogs.length && <div ref={setNode} className="h-1" />}
    </div>
  );
};

export default AllBlogs;
