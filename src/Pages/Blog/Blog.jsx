import React, { useEffect, useState } from 'react';
import { MdDateRange } from 'react-icons/md';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch('blog.json')
      .then(res => res.json())
      .then(data => setBlogs(data));
  }, []);

  return (
    <div className='bg-[#EFEFEF] p-6 rounded-2xl'>
      <h1 className='text-center text-3xl font-bold mb-6'>My Blogs</h1>
      <p className='text-center text-gray-600 text-base mb-6'>Let's learn basic concepts to become a good developer</p>

      {blogs.map((blog) => (
        <div key={blog.id} className="bg-white px-6 rounded-2xl shadow mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 py-3">
            {blog.id}. {blog.question}
          </h2>
          <p className="text-gray-700 border-t-2 border-b-2 border-base-300 border-dashed py-4 text-lg">
            <span className='text-gray-900 font-bold'>Answer:</span> {blog.answer}
          </p>
          <p className='text-gray-700 text-lg flex items-center gap-2 py-3 font-semibold'>
            <span className='text-2xl text-green-400'><MdDateRange /></span>
            Added at: {blog.date}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Blogs;
