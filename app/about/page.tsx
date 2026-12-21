export default function AboutPage() {
  return (
    <div className="wrap">
      <h1>How matching works</h1>
      <p className="lead">Every jogger gets a score out of 100 against your choices.</p>
      <ul className="rules">
        <li>40 points if you jog in the same area.</li>
        <li>30 points if you jog at the same time of day.</li>
        <li>Up to 30 points for pace, less one point for every 3 seconds per km between you.</li>
      </ul>
      <p>
        The sample data is also available as JSON at <a href="/api/joggers">/api/joggers</a>.
      </p>
    </div>
  );
}
