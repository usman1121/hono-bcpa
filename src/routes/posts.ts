import { Hono } from "hono";
import * as postService from "../services/postService";

const posts = new Hono();

posts.post("/", async (c) => {
  const body = await c.req.json();
  const created = await postService.createPost(body as any);
  return c.json(created || { success: true });
});

posts.get("/", async (c) => {
  const all = await postService.getAllPosts();
  return c.json(all);
});

posts.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const p = await postService.getPostById(id);
  return c.json(p || {});
});

posts.get("/:id/comments", async (c) => {
  const id = Number(c.req.param("id"));
  const comments = await postService.getCommentsForPost(id);
  return c.json(comments);
});

export default posts;
