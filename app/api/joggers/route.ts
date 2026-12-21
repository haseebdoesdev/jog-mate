import joggers from "@/data/joggers.json";

export function GET() {
  return Response.json(joggers);
}
