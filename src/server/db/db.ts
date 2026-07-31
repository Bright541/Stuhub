import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";
import {Pool} from "pg"

// Create connection pool
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// Create drizzle instance
export const db = drizzle(pool, { schema });