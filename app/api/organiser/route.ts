import joggers from "@/data/joggers.json";
import { AREAS } from "@/lib/match";

// How many joggers each area has, so organisers can choose where to hold the next group run.
export async function GET() {
  return Response.json(AREAS.map((area) => ({ area, joggers: joggers.filter((j) => j.area === area).length })));
}
