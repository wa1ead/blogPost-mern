import React, { useState, useEffect } from "react";
import axios from "axios";
import BlogCard from "./components/BlogCard";

export default function App() {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:3000/blogs");
      console.log(res);
      setBlogs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div>
      <h2>Blog Posts</h2>
      {blogs.map((blog) => (
        <BlogCard blog={blog} />
      ))}
    </div>
  );
}
