import Link from "next/link";
import { notFound } from "next/navigation";
import joggers from "@/data/joggers.json";
import { formatPace } from "@/lib/match";

// The whole page depends on the id, so there is no shared part to show first.
export const instant = false;

export function generateStaticParams() {
  return joggers.map(({ id }) => ({ id }));
}

export default async function JoggerPage({ params }: PageProps<"/joggers/[id]">) {
  const { id } = await params;
  const jogger = joggers.find((j) => j.id === id);
  if (!jogger) notFound();

  const invite = `Hi ${jogger.name}, want to jog together? ${jogger.area}, ${jogger.time.toLowerCase()}, about ${jogger.distance} km at ${formatPace(jogger.pace)} per km.`;

  return (
    <div className="wrap">
      <Link href="/joggers">Back to joggers</Link>
      <article className="bib profile">
        <h1>{jogger.name}</h1>
        <p className="pace">
          {formatPace(jogger.pace)} <span>per km</span>
        </p>
        <p>
          {jogger.area}, {jogger.time.toLowerCase()}, {jogger.distance} km
        </p>
        <p>{jogger.note}</p>
        <a
          className="button"
          href={`https://wa.me/?text=${encodeURIComponent(invite)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Invite on WhatsApp
        </a>
      </article>
    </div>
  );
}
