import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <h1>404: off the track</h1>
      <p className="lead">This page does not exist.</p>
      <Link href="/joggers" className="button">
        See all joggers
      </Link>
    </div>
  );
}
