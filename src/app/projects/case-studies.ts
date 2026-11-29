import type { ShowcaseImage } from "./showcase";
import { projectMedia } from "./media";

type Item = { title: string; description: string };

export type CaseStudy = {
  overview: string;
  contribution: string;
  challenge: string;
  solution: string;
  approach: Item[];
  workflow: {
    label: string;
    description: string;
    layout?: "roles";
    steps: Item[];
  };
  features: Item[];
  stack: Item[];
  images: ShowcaseImage[];
  takeaways: string[];
  sources: { label: string; href: string }[];
};

export const caseStudies: Readonly<Record<string, CaseStudy | undefined>> = {
  "fixgap-ai": {
    overview: "FixGap AI is an academic prototype for keeping simulated Lisbon rental listings aligned with guest feedback. It compares the current listing with reviews and nearby-place information, then routes proposed copy changes through a separate supervisor before applying them.",
    contribution: "My academic work included developing the multi-agent system for finding and resolving listing discrepancies. The workflow below describes the project implementation as a whole.",
    challenge: "A listing can omit an important detail that appears repeatedly in reviews. Managers need to find those patterns, decide which details belong in public copy, and avoid making claims that the available evidence cannot support.",
    solution: "A ReAct-style agent selects tools for the request at hand, retrieves evidence, and proposes a narrow edit when warranted. A supervisor can approve, request revision, or block the proposal. Approved edits affect the demo listing text and are recorded in an audit log.",
    approach: [
      { title: "Retrieve evidence for the selected listing", description: "Embed the search query and filter the Pinecone review search to the selected listing. Use nearby Google Places records as supporting context alongside the listing and guest reviews." },
      { title: "Separate planning from execution", description: "The agent reasons over tool results before deciding whether to investigate further, submit a proposal, or stop. A separate supervisor reviews the proposal, and application guardrails constrain which simulated fields can change." },
      { title: "Persist demo state with an audit trail", description: "Supabase stores the simulated page state and audit records. The demo can restore the listing to its source state for another run." },
    ],
    workflow: {
      label: "Evidence-to-edit workflow",
      description: "The supervisor can send a proposal back for revision or block it. The final write applies only when the proposal is approved and passes the application checks.",
      steps: [
        { title: "Owner request", description: "Choose a simulated listing and describe an issue." },
        { title: "ReAct agent", description: "Read listing state, retrieve Pinecone reviews, and consult place context as needed." },
        { title: "Edit proposal", description: "Draft a supported change or stop if the evidence is insufficient." },
        { title: "Supervisor", description: "Approve, revise, or block the proposal." },
        { title: "Simulated update", description: "Persist approved copy and audit records in Supabase." },
      ],
    },
    features: [
      { title: "Listing-specific evidence", description: "Semantic review retrieval is scoped to the selected property." },
      { title: "Controlled editing", description: "The supervisor and guardrails limit updates to supported copy in the simulated listing." },
      { title: "Auditability", description: "The project records edits and exposes agent steps in the execution response." },
    ],
    stack: [
      { title: "Application", description: "Next.js, TypeScript, Vercel" },
      { title: "Agent and retrieval", description: "ReAct, LLMod.ai, GPT-5.4 mini, text-embedding-3-small, Pinecone" },
      { title: "State", description: "Supabase" },
    ],
    images: projectMedia["fixgap-ai"],
    takeaways: [
      "The repository documents a demo dataset of 50 Lisbon listings selected for guest-review coverage and nearby-place context.",
      "Separating retrieval, proposal review, and execution gives the prototype a clear place to stop when the available evidence cannot support an edit.",
    ],
    sources: [
      { label: "Agent orchestration", href: "https://raw.githubusercontent.com/opalzvieli-kaia/FixGap-AI/main/lib/agent.ts" },
      { label: "Guardrails", href: "https://raw.githubusercontent.com/opalzvieli-kaia/FixGap-AI/main/lib/guardrails.ts" },
    ],
  },
  personamatch: {
    overview: "PersonaMatch is an academic data engineering and analytics project that ranks Airbnb listings for four traveler personas. The Databricks pipeline combines listing attributes, review text, and nearby urban context. The Base44 demo illustrates how travelers can explore persona-specific rankings.",
    contribution: "My academic work included building the interactive recommendation app, working with PySpark and Databricks on data preparation and scoring, and validating outputs with teammates.",
    challenge: "The same listing can be a strong match for a family and a poor match for a remote worker. A single rating can't explain that difference, and relevant details about the surrounding area and guest experience are spread across structured records and free text.",
    solution: "The team built a scoring pipeline with separate rules for singles, couples, families, and remote workers. Review language, amenities, and nearby places contribute signals that each persona weighs differently.",
    approach: [
      { title: "Prepare listings and external context", description: "Spark notebooks clean and type incoming records, flatten nested amenities and reviews, and prepare listings and nearby places for feature engineering." },
      { title: "Represent text and neighborhoods", description: "Pretrained GloVe vectors and persona lexicons turn text into scoring signals. Grid bucketing and geographic distance narrow the spatial join before nearby-place vectors are aggregated per listing." },
      { title: "Score and compare", description: "The scoring notebook combines semantic and structured features, retains raw scores and debug fields, and produces a separate internal-only score for comparison. The visual analysis notebook examines how rankings and spatial patterns change." },
    ],
    workflow: {
      label: "Persona scoring pipeline",
      description: "This diagram follows the Databricks notebooks through analytical outputs. The public Base44 app demonstrates the product experience separately.",
      steps: [
        { title: "Raw inputs", description: "Listing attributes, review text, and external place records." },
        { title: "Spark ETL", description: "Clean, parse, and flatten data in Databricks." },
        { title: "Feature preparation", description: "Build text vectors and aggregate nearby places after spatial joins." },
        { title: "Persona scoring", description: "Apply persona lexicons and weighted rules to each listing." },
        { title: "Visual analysis", description: "Inspect rankings, score distributions, and maps." },
      ],
    },
    features: [
      { title: "Four traveler profiles", description: "The demo lets visitors switch among family, couple, single, and remote-worker views." },
      { title: "Map and ranked results", description: "The live app includes a property map, amenity filters, and a best matches section." },
      { title: "Inspectable scoring", description: "The notebooks preserve raw scores and debug details alongside the presentation values." },
    ],
    stack: [
      { title: "Data processing", description: "Python, PySpark, Databricks, Azure storage" },
      { title: "Feature engineering", description: "GloVe, persona lexicons, geospatial joins" },
      { title: "Visualization and demo", description: "Folium, Base44" },
    ],
    images: projectMedia["personamatch"],
    takeaways: [
      "The notebook includes full and internal-only scoring paths, which make it possible to inspect how external neighborhood context changes model rankings.",
      "Keeping raw scores and debug fields separate from presentation values makes it easier to explain what contributed to a recommendation.",
    ],
    sources: [
      { label: "Spark ETL notebook", href: "https://raw.githubusercontent.com/opalzvieli-kaia/PersonaMatch/main/03_etl_pipeline.ipynb" },
      { label: "Persona scoring notebook", href: "https://raw.githubusercontent.com/opalzvieli-kaia/PersonaMatch/main/05_scoring_model.ipynb" },
      { label: "Visual analysis notebook", href: "https://raw.githubusercontent.com/opalzvieli-kaia/PersonaMatch/main/06_visual_insights.ipynb" },
    ],
  },
  "medium-article-rag-assistant": {
    overview: "The Medium Article RAG Assistant is a Python API that answers questions using a fixed collection of 7,682 Medium articles. It returns retrieved passages alongside the answer so the evidence can be inspected.",
    contribution: "This was an individual academic assignment. I built the assistant, its ingestion workflow, and the Python endpoints used for the demo.",
    challenge: "Answers had to stay within the supplied article collection. Embedding whole articles would make it harder to retrieve a focused passage, while returning many chunks from the same article could crowd out other relevant sources.",
    solution: "The ingestion script embeds overlapping passages and article metadata in Pinecone. At question time the retriever searches a wider candidate pool, keeps the highest-ranked passage for each distinct article, and passes the resulting context to the answer model.",
    approach: [
      { title: "Chunk and index the collection", description: "Split the article text into 512-word windows with 20% overlap. Embed each passage alongside fields such as title, author, and tags, and retain article identifiers and URLs as metadata." },
      { title: "Retrieve distinct sources", description: "Embed the question, query Pinecone, and consolidate candidates by article before selecting up to eight sources. The retrieval code can generate focused query variants for specific question types." },
      { title: "Return inspectable answers", description: "The prompt endpoint returns the answer, retrieved context, and the augmented prompt. The system prompt instructs the model to say when the supplied articles cannot answer a question." },
    ],
    workflow: {
      label: "Indexing and question-answering flow",
      description: "Indexing prepares the corpus once. At query time, the API retrieves from that index and sends only the selected context to the answer-generation step.",
      steps: [
        { title: "Offline ingestion", description: "Chunk the Medium CSV and embed passages with metadata." },
        { title: "Pinecone index", description: "Store passage vectors and article metadata." },
        { title: "Question retrieval", description: "Embed the question and select passages from distinct articles." },
        { title: "Grounded answer", description: "Generate an answer from the retrieved context and include that context in the response." },
      ],
    },
    features: [
      { title: "Distinct article retrieval", description: "Deduplication keeps one article from dominating multi-result questions." },
      { title: "Auditable context", description: "The API exposes the evidence and prompt sent to the model." },
      { title: "Public settings endpoint", description: "The read-only stats endpoint reports chunk size, overlap, and retrieval count." },
    ],
    stack: [
      { title: "API", description: "Python, REST, Vercel serverless functions" },
      { title: "Model access", description: "OpenAI SDK, LLMod.ai, text-embedding-3-small, GPT-5 mini" },
      { title: "Vector search", description: "Pinecone" },
    ],
    images: projectMedia["medium-article-rag-assistant"],
    takeaways: [
      "The design report records 22,174 indexed passages and four assignment checks after ingestion. The checks covered precise retrieval, a list of distinct articles, summary extraction, and an evidence-based recommendation.",
      "Those assignment checks assess behavior on four specific questions.",
    ],
    sources: [
      { label: "Retrieval and generation code", href: "https://raw.githubusercontent.com/opalzvieli-kaia/medium-rag-assignment/main/rag_core.py" },
      { label: "Design and validation report", href: "https://raw.githubusercontent.com/opalzvieli-kaia/medium-rag-assignment/main/RAG_REPORT.md" },
    ],
  },
  focuscheck: {
    overview: "FocusCheck is a Hebrew, right-to-left UX prototype for school feedback. It demonstrates how students, parents, teachers, and administrators could interact with a shared feedback process through interfaces tailored to their roles.",
    contribution: "The repository credits Opal and Shoval Zvieli as contributors. My documented work was designing feedback flows, interfaces, and dashboards for the four user roles.",
    challenge: "Students need a simple way to describe their classroom experience. Teachers, parents, and school administrators each need a different level of detail and a different set of decisions to make from that feedback.",
    solution: "The browser prototype gives each role its own starting point. It pairs a short student questionnaire with parent and teacher views and sample class- and grade-level charts for administrators.",
    approach: [
      { title: "Design for each role", description: "The role selector opens a separate screen for the student, parent, teacher, or administrator. Each screen exposes controls and information for that role." },
      { title: "Keep the prototype self-contained", description: "The single HTML page uses JavaScript to render screens and track selections in browser memory. Dashboard data comes from bundled examples." },
      { title: "Use charts to support comparisons", description: "Canvas charts render selected questions, classes, and grades from the example data. Teachers can also explore a questionnaire builder and a results view." },
    ],
    workflow: {
      label: "Role-based prototype architecture",
      description: "The four views are branches of the same browser prototype. The charts read bundled data independently of student submissions.",
      layout: "roles",
      steps: [
        { title: "Role selector", description: "Open a role-specific view in one client-side app." },
        { title: "Student", description: "Answer a short emoji-scale questionnaire and receive confirmation." },
        { title: "Parent", description: "Explore question-level example insights." },
        { title: "Teacher", description: "Build a questionnaire and switch to sample result charts." },
        { title: "Administrator", description: "Compare example distributions across classes and grades." },
      ],
    },
    features: [
      { title: "Emoji-scale questionnaire", description: "Student ratings cover workload, understanding, and concentration, with a check that all questions are answered." },
      { title: "Teacher questionnaire builder", description: "The prototype lets teachers select questions and switch to a results view." },
      { title: "Administrator comparisons", description: "Class and grade views make it possible to compare bundled example distributions." },
    ],
    stack: [
      { title: "Prototype", description: "HTML, CSS, vanilla JavaScript" },
      { title: "Visualization", description: "HTML Canvas, browser-side sample data" },
      { title: "Hosting", description: "GitHub Pages" },
    ],
    images: projectMedia["focuscheck"],
    takeaways: [
      "The prototype demonstrates four ways to present a school feedback workflow. Its sample data illustrates the intended interaction and information hierarchy.",
    ],
    sources: [
      { label: "Interactive prototype source", href: "https://raw.githubusercontent.com/opalzvieli-kaia/FocusCheck/main/FocusCheck.html" },
      { label: "Project brief and contributors", href: "https://raw.githubusercontent.com/opalzvieli-kaia/FocusCheck/main/README_FocusCheck.md" },
    ],
  },
};
