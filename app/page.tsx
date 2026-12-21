import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="track">
        <div className="wrap">
          <h1>Find a jogging partner who keeps your pace</h1>
          <Link href="/joggers" className="button">
            Find partners
          </Link>
        </div>
      </section>
      <section className="wrap">
        <h2>Next group run</h2>
        <p className="lead">{process.env.NEXT_GROUP_RUN ?? "To be announced"}</p>
      </section>
    </>
  );
}
