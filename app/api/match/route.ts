import joggers from "@/data/joggers.json";
import { rank } from "@/lib/match";

export async function POST(request: Request) {
  const me = await request.json();
  return Response.json(rank(me, joggers).slice(0, 3));
}
