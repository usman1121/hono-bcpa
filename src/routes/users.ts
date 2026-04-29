import { Hono } from "hono";
import * as userService from "../services/userService";

const users = new Hono();

users.post("/", async (c) => {
  const body = await c.req.json();
  const created = await userService.createUser(body as any);
  return c.json(created || { success: true });
});

users.get("/", async (c) => {
  const all = await userService.getAllUsers();
  return c.json(all);
});

users.get("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const u = await userService.getUserById(id);
  return c.json(u || {});
});

users.get("/:id/posts", async (c) => {
  const id = Number(c.req.param("id"));
  const posts = await userService.getPostsByUser(id);
  return c.json(posts);
});

export default users;
