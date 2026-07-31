import { db } from "../db/db";
import { user } from "../db/schema";
import {eq} from "drizzle-orm";

export const createUser = async (data: { name: string; email: string }) => {
    const newUser = await db.insert(user).values({
        ...data,
        role: "STUDENT",
    }).returning();

    return newUser;
};


export const getUsers = async() => {
const users = await db.select().from(user);
return users;
}

export const getUserById = async (id: string) => {
    const result = await db
        .select()
        .from(user)
        .where(eq(user.id, id));

    return result[0];
};

export const deleteUser = async (id: string) => {
    const result = await db
        .delete(user)
        .where(eq(user.id, id))
        .returning();

    return result[0]; // returns deleted user or undefined
};

