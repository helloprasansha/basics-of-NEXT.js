import { date, integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  gender: varchar({ length: 255 }).notNull(),
});

export const register = pgTable("register", {
 id: integer().primaryKey().generatedAlwaysAsIdentity(), 
 name: varchar({length: 255}).notNull(),
 date: date(),
})
