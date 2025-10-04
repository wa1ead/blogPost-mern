import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axios.get("http://localhost:5000/blogs");
    setBlogs(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/blogs/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post("http://localhost:5000/blogs", form);
    }
    setForm({ title: "", content: "" });
    fetchBlogs();
  };

  const handleEdit = (blog) => {
    setForm({ title: blog.title, content: blog.content });
    setEditingId(blog._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/blogs/${id}`);
    fetchBlogs();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">📝 Blogs</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-1/2 mb-6">
        <input
          type="text"
          placeholder="Blog Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="p-2 border rounded"
          required
        />
        <textarea
          placeholder="Blog Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="p-2 border rounded"
          required
        />
        <button className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          {editingId ? "Update Blog" : "➕ Add Blog"}
        </button>
      </form>

      <div className="grid gap-4 w-1/2">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold text-lg">{blog.title}</h2>
              <p>{blog.content}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(blog)}
                className="px-3 py-1 bg-yellow-400 text-white rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(blog._id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
