import { int, sqliteTable, text, index } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users_table", {
  id: int("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  age: int("age").notNull(),
  email: text("email").notNull().unique(),
});

export const postsTable = sqliteTable(
  "posts_table",
  {
    id: int("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    content: text("content").notNull(),
    userId: int("user_id").notNull().references(() => usersTable.id),
  },
  (table) => ({
    userIdIdx: index("posts_user_id_idx").on(table.userId),
  }),
);

export const commentsTable = sqliteTable(
  "comments_table",
  {
    id: int("id").primaryKey({ autoIncrement: true }),
    content: text("content").notNull(),
    postId: int("post_id").notNull().references(() => postsTable.id),
    userId: int("user_id").notNull().references(() => usersTable.id),
  },
  (table) => ({
    postIdIdx: index("comments_post_id_idx").on(table.postId),
  }),
);
