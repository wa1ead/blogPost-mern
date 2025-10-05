const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

app.use(cors());

app.use(express.json());

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

mongoose
  .connect(
    "mongodb+srv://wa1ead:wa1ead@cluster0.vepqxhf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("DB connected");
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

const blogSchema = mongoose.Schema({
  title: String,
  content: String,
});

const Blog = mongoose.model("Blog", blogSchema);

app.get("/blogs", async (req, res) => {
  const data = await Blog.find();
  res.send(data);
});

app.post("/blogs", async (req, res) => {
  const blog = new Blog(req.body);
  res.send(await blog.save());
});

app.put("/blogs/:id", async (req, res) => {
  const id = req.params.id;
  const blog = await Blog.findByIdAndUpdate(id, req.body);
  res.send(blog);
});

app.delete("/blogs/:id", async (req, res) => {
  const { id } = req.params;
  const blog = await Blog.findByIdAndDelete(id);
  res.send(blog);
});
