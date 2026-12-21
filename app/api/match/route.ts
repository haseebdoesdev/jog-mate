import joggers from "@/data/joggers.json";
import { rank } from "@/lib/match";
import { Preferences } from "@/lib/preferences";
import { allow } from "@/lib/rateLimit";

export async function POST(request: Request) {
  // Vercel sets this header itself, so a visitor cannot choose the value.
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!allow(ip)) {
    return Response.json({ error: "Too many requests" }, { status: 429, headers: { "Retry-After": "60" } });
  }
  const me = Preferences.safeParse(await request.json().catch(() => null));
  if (!me.success) {
    return Response.json({ error: "Invalid area, time or pace" }, { status: 400 });
  }
  return Response.json(rank(me.data, joggers).slice(0, 3));
}
