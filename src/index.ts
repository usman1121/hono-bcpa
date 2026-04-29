import { Hono } from "hono";
import "dotenv/config";
import usersRouter from "./routes/users";
import postsRouter from "./routes/posts";
import commentsRouter from "./routes/comments";

const app = new Hono();

app.get("/", (c) => c.text("hono-bcpa API root"));

app.route("/users", usersRouter);
app.route("/posts", postsRouter);
app.route("/comments", commentsRouter);

const port = Number(process.env.PORT || 3000);
console.log(`Starting server on http://localhost:${port}`);
Bun.serve({ fetch: app.fetch, port });

export default app;
