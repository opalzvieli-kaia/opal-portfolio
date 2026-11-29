import {
  ArrowRight, Bot, ChartNoAxesCombined, ClipboardList, Database, Files, House,
  LayoutDashboard, MapPin, MessageSquare, Search, ShieldCheck, Split, UserRound,
  Waypoints, type LucideIcon,
} from "lucide-react";
import type { ArtworkVariant } from "./data";

const concepts: Record<ArtworkVariant, [string, LucideIcon][]> = {
  agents: [["Listing agent", Bot], ["Supervisor", ShieldCheck], ["Audit log", ClipboardList]],
  matching: [["Traveler", UserRound], ["Persona match", Search], ["Stay", House]],
  retrieval: [["Articles", Files], ["Vector search", Database], ["Assistant", MessageSquare]],
  transit: [["Transit stops", MapPin], ["Usage patterns", Waypoints], ["Tableau maps", LayoutDashboard]],
  experiment: [["A / B variants", Split], ["Ad experiment", ClipboardList], ["CTR & CPC", ChartNoAxesCombined]],
  feedback: [["Users", UserRound], ["Feedback", MessageSquare], ["Dashboards", LayoutDashboard]],
};

export function ProjectArtwork({ variant }: { variant: ArtworkVariant }) {
  return (
    <div className={`project-art visual-${variant}`} aria-hidden="true">
      <div className="concept-flow">
        {concepts[variant].map(([label, Icon], index) => (
          <div className="concept-step" key={label}>
            {index > 0 && <ArrowRight className="concept-arrow" size={14} />}
            <div className="concept-node">
              <Icon size={25} strokeWidth={1.45} />
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
