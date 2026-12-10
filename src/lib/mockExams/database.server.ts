import 'server-only';
import { neon } from '@neondatabase/serverless';
import type { NeonQueryFunction } from '@neondatabase/serverless';

let cachedUrl: string | undefined;
let cachedClient: NeonQueryFunction<false, false> | undefined;

export function getMockDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (!cachedClient || cachedUrl !== connectionString) {
    cachedUrl = connectionString;
    cachedClient = neon(connectionString) as NeonQueryFunction<false, false>;
  }
  return cachedClient;
}
