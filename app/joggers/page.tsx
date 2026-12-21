import PartnerFinder from "@/components/PartnerFinder";
import joggers from "@/data/joggers.json";

export default function JoggersPage() {
  return (
    <div className="wrap">
      <h1>Joggers</h1>
      <p className="note">These are sample joggers for a class demo.</p>
      <PartnerFinder joggers={joggers} />
    </div>
  );
}
