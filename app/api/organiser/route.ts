import joggers from "@/data/joggers.json";
import { AREAS } from "@/lib/match";
import { isOrganiser } from "@/lib/organiser";

// How many joggers each area has, so organisers can choose where to hold the next group run.
export async function GET(request: Request) {
  if (!isOrganiser(request.headers.get("authorization"))) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers: { "WWW-Authenticate": "Bearer" } });
  }
  return Response.json(AREAS.map((area) => ({ area, joggers: joggers.filter((j) => j.area === area).length })));
}
