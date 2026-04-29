import { db } from "../db";
import { usersTable, postsTable } from "../schema";
import { eq } from "drizzle-orm";

export async function createUser(data: { name: string; age: number; email: string }) {
  await db.insert(usersTable).values(data);
  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, data.email));
  return user;
}

export async function getAllUsers() {
  return db.select().from(usersTable);
}

export async function getUserById(id: number) {
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id));
  return user;
}

export async function getPostsByUser(userId: number) {
  return db.select().from(postsTable).where(eq(postsTable.userId, userId));
}
