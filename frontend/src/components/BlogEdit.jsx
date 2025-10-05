import React, { useState, useEffect } from "react";
import axios from "axios";

export default function BlogEdit({ blog }) {
  const [form, setForm] = useState({
    title: blog.title,
    content: blog.content,
  });

  const onUpdate = async (id) => {
    await axios.put(`http://localhost:3000/blogs/${id}`, form);
  };

  useEffect(() => {
    onUpdate();
  }, [form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(blog._id);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow flex flex-col gap-2"
    >
      <input
        type="text"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="p-2 border rounded"
        placeholder="Blog Title"
        required
      />
      <textarea
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
        className="p-2 border rounded"
        placeholder="Blog Content"
        required
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Save
        </button>
        <button
          type="button"
          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
