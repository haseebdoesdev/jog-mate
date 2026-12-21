export const AREAS = ["City Park", "Lakeside", "Old Town", "Riverside", "University"];
export const TIMES = ["Early morning", "Lunch break", "Evening", "Late night"];
export const PACES = [270, 300, 330, 360, 390, 420, 450, 480]; // seconds per km

export type Preferences = { area: string; time: string; pace: number };
export type Jogger = Preferences & { id: string; name: string; distance: number; note: string };

export function formatPace(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// Out of 100: area 40, time 30, pace 30 (one point lost per 3 s/km of difference).
export function score(me: Preferences, jogger: Preferences) {
  const pace = Math.max(0, 30 - Math.abs(me.pace - jogger.pace) / 3);
  return (me.area === jogger.area ? 40 : 0) + (me.time === jogger.time ? 30 : 0) + pace;
}

export function rank(me: Preferences, joggers: Jogger[]) {
  return joggers
    .map((jogger) => ({ ...jogger, match: score(me, jogger) }))
    .sort((a, b) => b.match - a.match);
}
