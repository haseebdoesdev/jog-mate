import { createHash, timingSafeEqual } from "node:crypto";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

// Refuses everyone when no token is configured.
export function isOrganiser(authorization: string | null, token = process.env.ORGANISER_TOKEN) {
  return Boolean(token) && timingSafeEqual(sha256(authorization ?? ""), sha256(`Bearer ${token}`));
}
