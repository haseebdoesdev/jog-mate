"use client";

import Link from "next/link";
import { useState } from "react";
import { AREAS, PACES, TIMES, formatPace, rank, type Jogger } from "@/lib/match";

export default function PartnerFinder({ joggers }: { joggers: Jogger[] }) {
  const [area, setArea] = useState(AREAS[0]);
  const [time, setTime] = useState(TIMES[0]);
  const [pace, setPace] = useState(360);

  return (
    <>
      <div className="filters">
        <label>
          Where you jog
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label>
          When you jog
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {TIMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Your pace
          <select value={pace} onChange={(e) => setPace(Number(e.target.value))}>
            {PACES.map((p) => (
              <option key={p} value={p}>
                {formatPace(p)} per km
              </option>
            ))}
          </select>
        </label>
      </div>

      <h2 aria-live="polite">
        Best matches for {area}, {time.toLowerCase()}
      </h2>
      <ul className="bibs">
        {rank({ area, time, pace }, joggers).map((jogger) => (
          <li key={jogger.id} className="bib">
            <div className="bib-top">
              <h3>
                <Link href={`/joggers/${jogger.id}`}>{jogger.name}</Link>
              </h3>
              <span className="match">{jogger.match}% match</span>
            </div>
            <p className="pace">
              {formatPace(jogger.pace)} <span>per km</span>
            </p>
            <p>
              {jogger.area}, {jogger.time.toLowerCase()}, {jogger.distance} km
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
