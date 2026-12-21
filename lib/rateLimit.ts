export const LIMIT = 10; // requests per IP address per minute

// shortcut: counts live in one server instance's memory; use a shared store such as Redis when traffic needs several.
let windowStart = 0;
const hits = new Map<string, number>();

export function allow(ip: string, now = Date.now()) {
  if (now - windowStart >= 60_000) {
    windowStart = now;
    hits.clear();
  }
  const count = (hits.get(ip) ?? 0) + 1;
  hits.set(ip, count);
  return count <= LIMIT;
}
