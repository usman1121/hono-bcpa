import { db } from "../db";
import { commentsTable } from "../schema";
import { eq } from "drizzle-orm";

export async function createComment(data: { content: string; postId: number; userId: number }) {
  await db.insert(commentsTable).values(data);
  const [c] = await db.select().from(commentsTable).where(eq(commentsTable.postId, data.postId)).limit(1);
  return c;
}

export async function getAllComments() {
  return db.select().from(commentsTable);
}

export async function getCommentById(id: number) {
  const [c] = await db.select().from(commentsTable).where(eq(commentsTable.id, id));
  return c;
}
