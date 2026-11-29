import type { ShowcaseImage } from "./showcase";

function screenshot(file: string, alt: string, caption: string, width = 1280, height = 840): ShowcaseImage {
  return { src: `${basePath}/projects/showcase/${file}.webp`, alt, caption, width, height };
}

export const projectMedia = {
  "fixgap-ai": [
    screenshot("fixgap-ai", "FixGap AI public demo showing the simulated Lisbon listing and photo grid", "Simulated listing interface"),
    screenshot("fixgap-owner", "FixGap AI owner agent panel beside the simulated listing", "Owner-agent workspace"),
  ],
  "personamatch": [
    screenshot("personamatch", "PersonaMatch demo with stay filters and four traveler persona cards", "Persona selection and stay filters"),
    screenshot("personamatch-lower", "PersonaMatch demo with listing pins on the property map", "Property map"),
    screenshot("personamatch-ranked", "PersonaMatch demo showing ranked property cards with example match scores", "Ranked listings with demo scores"),
  ],
  "medium-article-rag-assistant": [
    screenshot("medium-article-rag-assistant", "Deployed Medium RAG API landing page listing the stats and prompt endpoints", "Deployed API landing page", 840, 300),
    screenshot("medium-stats", "Browser view of JSON showing chunk size, overlap ratio, and top-k settings", "Read-only retrieval settings", 840, 220),
  ],
  "focuscheck": [
    screenshot("focuscheck", "Hebrew FocusCheck landing page with four role cards", "Role selection"),
    screenshot("focuscheck-student", "The student questionnaire showing three questions and emoji rating choices", "Student feedback questionnaire"),
    screenshot("focuscheck-admin", "Administrator dashboard with class and grade tabs and a sample chart", "Administrator dashboard with sample data"),
  ],
} satisfies Record<string, ShowcaseImage[]>;

export function getProjectPreview(slug: string) {
  const media: Record<string, ShowcaseImage[] | undefined> = projectMedia;
  return media[slug]?.[0];
}
import { basePath } from "../../site";
