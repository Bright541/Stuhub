import {pgEnum, pgTable, uuid, varchar, timestamp, text , unique} from "drizzle-orm/pg-core";

 export const userRole = pgEnum("userRole" , ["TEACHER","STUDENT"])
export const user = pgTable("user", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 200 }).notNull(),
    email: varchar("email", { length: 200 }).notNull().unique(),
    role: userRole("role").notNull().default("STUDENT"),
    createdAt: timestamp("createdAt").defaultNow()
})
export const hub = pgTable("hub", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 200 }).notNull(),
    desc: text("desc"),
    createdBy: uuid("createdBy")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("createdAt").defaultNow()
})

export const hub_member = pgTable("hub_member", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("userId")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),
    hubId: uuid("hubId")
        .notNull()
        .references(() => hub.id, { onDelete: "cascade" }),
    joinedAt: timestamp("joinedAt").defaultNow()
}, (table) => ({
    uniqueMembership: unique().on(table.userId, table.hubId)
}))

export const messages = pgTable("messages", {
    id: uuid("id").primaryKey().defaultRandom(),
    content: text("content").notNull(),
    hubID:uuid("hubID").references(() => hub.id),
    userID:uuid("userId").references(() => user.id),
    createdAt: timestamp("createdAt").defaultNow()
})

export const material = pgTable("material", {
    id: uuid("id").primaryKey().defaultRandom(),

    title: varchar("title", { length: 255 }).notNull(),

    fileUrl: text("fileUrl").notNull(),

    hubId: uuid("hubId")
        .notNull()
        .references(() => hub.id, { onDelete: "cascade" }),

    uploadedBy: uuid("uploadedBy")
        .notNull()
        .references(() => user.id, { onDelete: "cascade" }),

    createdAt: timestamp("createdAt").defaultNow()
})
