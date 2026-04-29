import { db } from "../db";
import { postsTable, commentsTable } from "../schema";
import { eq } from "drizzle-orm";

export async function createPost(data: { title: string; content: string; userId: number }) {
  await db.insert(postsTable).values(data);
  const [post] = await db.select().from(postsTable).where(eq(postsTable.title, data.title)).limit(1);
  return post;
}

export async function getAllPosts() {
  return db.select().from(postsTable);
}

export async function getPostById(id: number) {
  const [post] = await db.select().from(postsTable).where(eq(postsTable.id, id));
  return post;
}

export async function getCommentsForPost(postId: number) {
  return db.select().from(commentsTable).where(eq(commentsTable.postId, postId));
}
