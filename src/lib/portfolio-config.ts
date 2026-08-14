// Edit these to tune the portfolio.
export const GITHUB_USERNAME = "madlad-code";

// Optional: set your Medium username (without @) to wire up the writing feed.
// Leave empty to hide the section gracefully.
export const MEDIUM_USERNAME = "";

// Featured / curated projects. Keys are GitHub repo names (case-insensitive).
// `title` overrides the repo name. `status` overrides the auto-derived status.
// `stack` overrides the stack chips. `hidden: true` excludes a repo.
// Repos NOT listed here still appear under "Other repos" but hidden ones never show.
export type ProjectStatus =
  | "building"
  | "active"
  | "coursework"
  | "concept"
  | "finished"
  | "archived";

export interface ProjectOverride {
  title?: string;
  status?: ProjectStatus;
  stack?: string[];
  blurb?: string;
  featured?: boolean;
  hidden?: boolean;
}

export const PROJECT_OVERRIDES: Record<string, ProjectOverride> = {
  "natvakt": {
    status: "active",
    featured: true,
    stack: ["Python", "scapy", "FastAPI", "Raspberry Pi"],
    blurb:
      "Nätverksmonitor för hemma-LAN, byggd för Raspberry Pi: ARP-scan + passiv lyssning, enhetsdatabas med historik och notis när okänd enhet dyker upp på nätverket.",
  },
  "kuvert": {
    status: "active",
    featured: true,
    stack: ["Python", "X25519", "ChaCha20-Poly1305", "mDNS"],
    blurb:
      "Krypterad filöverföring mellan egna enheter på LAN — utan moln. Eget protokoll (primitiverna från cryptography, aldrig egna), SAS-verifiering mot MITM och dokumenterad hotmodell.",
  },
  "hardvarulabb": {
    status: "building",
    stack: ["KiCad", "Elektronik", "I2C", "GitHub Actions"],
    blurb:
      "Elektronikdesigner, byggen och mätningar. CI renderar KiCad-scheman automatiskt vid push. Första bygget: strömmätnings-HAT för Raspberry Pi (INA228).",
  },
  "algoritmer": {
    status: "active",
    stack: ["Python", "Algoritmer", "pytest"],
    blurb:
      "Tävlingsprogrammerings- och kurslösningar med tester och komplexitetsanalys per problem.",
  },
  "tender-scan": {
    title: "tender-scan",
    status: "active",
    featured: true,
    stack: ["Python", "SQLite", "Docker", "TED API"],
    blurb:
      "Bevakar och analyserar svenska offentliga upphandlingar via TED:s öppna API. Byggt för att ge små leverantörer beslutsunderlag om ramavtal — takvolymer mot faktiska avrop.",
  },
  "FS-Lap-Simulation": {
    title: "FS Lap Simulation",
    status: "building",
    featured: true,
    stack: ["Python", "NumPy", "Fysiksimulering"],
    blurb:
      "Varvtidssimulator för Formula Student: quasi-steady-state-lösare som visar hur vikt, aerodynamik och effekt påverkar varvtiden — känslighetsanalys för konceptbeslut.",
  },
  "option_pricing": {
    status: "building",
    featured: true,
    stack: ["Python", "Black-Scholes", "Monte Carlo"],
    blurb:
      "Optionsprissättning med Black-Scholes, binomialträd och Monte Carlo — testad mot riktiga marknadspriser och implied volatility ur faktiska optionskedjor.",
  },
  "noda_turbo": {
    title: "Noda Copilot",
    status: "building",
    featured: true,
    stack: ["TypeScript", "GraphQL", "Python", "LLM"],
    blurb:
      "Realtidsdashboard och AI-copilot för fjärrvärmedata, byggd under praktik på NODA Intelligent Systems. Fullstack: ingestion, GraphQL-API, Next.js och RAG-baserad LLM-tjänst.",
  },
  "trailing_stop_loss": {
    status: "building",
    featured: false,
    blurb:
      "Kvantitativ studie: förändrar trailing stop-exits utfallsfördelningen när entryn är ren slump?",
  },
  "gmailsummarize": {
    status: "concept",
    featured: false,
  },
  "Worker-Simulation": { hidden: true },
  "equally_weighted_index": { hidden: true },
  "PORSCHE911": { hidden: true },
  "portfolio-gatsby": { hidden: true },
  "portfolio-vite": { hidden: true },
  "madlad-code": { hidden: true },
};

// Manually authored projects that aren't (yet) on GitHub.
export const MANUAL_PROJECTS: Array<{
  title: string;
  stack: string[];
  status: ProjectStatus;
  url?: string;
  blurb?: string;
  featured?: boolean;
}> = [];
