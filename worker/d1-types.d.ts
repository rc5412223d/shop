// Minimal D1 types used by this project until Cloudflare-generated types are configured.
interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface D1PreparedStatement {
  bind(...values: Array<string | number>): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
}

interface D1Result<T> {
  results: T[];
  success: boolean;
  meta: Record<string, unknown>;
}
