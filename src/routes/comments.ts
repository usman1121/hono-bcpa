import { Hono } from "hono";
import * as commentService from "../services/commentService";

const comments = new Hono();

comments.post("/", async (c) => {
  const body = await c.req.json();
  const created = await commentService.createComment(body as any);
  return c.json(created || { success: true });
});

comments.get("/", async (c) => {
  const all = await commentService.getAllComments();
  return c.json(all);
});

comments.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const cm = await commentService.getCommentById(id);
  return c.json(cm || {});
});

export default comments;
