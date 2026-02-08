import { neon } from '@neondatabase/serverless';

// Initialize the Neon client
// In development (local), this uses the DATABASE_URL from .env
// In production (Cloudflare), this uses the DATABASE_URL secret
const sql = neon(import.meta.env.DATABASE_URL);

export default sql;

/**
 * Example usage:
 * 
 * import sql from '../lib/db';
 * 
 * export async function getPosts() {
 *   const posts = await sql`SELECT * FROM posts`;
 *   return posts;
 * }
 */
