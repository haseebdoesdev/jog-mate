import { z } from "zod";
import { AREAS, TIMES } from "./match.ts";

export const Preferences = z.strictObject({
  area: z.enum(AREAS),
  time: z.enum(TIMES),
  pace: z.number().int().min(180).max(900), // seconds per km
});
