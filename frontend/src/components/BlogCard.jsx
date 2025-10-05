import React, { useState } from "react";
import axios from "axios";
import BlogEdit from "./BlogEdit";

export default function BlogCard({ blog }) {
  const [editId, setEditId] = useState(null);

  const handleEdit = () => {
    setEditId(blog._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/blogs/${id}`);
    alert("Blog deleted");
  };

  return (
    <div className="border p-4 rounded-md shadow-md">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-700">{blog.content}</p>
      <div>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
          onClick={() => {
            handleEdit();
          }}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => {
            handleDelete(blog._id);
          }}
        >
          Delete
        </button>
      </div>
      {editId === blog._id && (
        <BlogEdit blog={blog} onCancel={() => setEditId(null)} />
      )}
    </div>
  );
}
