import {
  PROJECT_OVERRIDES,
  MANUAL_PROJECTS,
  type ProjectStatus,
} from "./portfolio-config";
// Statisk snapshot genererad vid byggtid av scripts/fetch-github-data.mjs.
// Inga API-anrop från besökarens webbläsare → ingen rate limit, fungerar utan JS-nät.
import snapshot from "@/generated/github-data.json";

// Datum då snapshoten hämtades — visas i sidfoten så sajten inte påstår "live".
export const snapshotFetchedAt: string = (snapshot.fetchedAt as string) ?? "";

export interface Project {
  id: string;
  title: string;
  url?: string;
  stack: string[];
  status: ProjectStatus;
  blurb?: string;
  stars?: number;
  pushedAt?: string;
  featured: boolean;
  source: "github" | "manual";
}

interface GhRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

// Status utan override: arkiverat repo → archived, nyligen pushat → active, annars finished.
// Kuraterade statusar sätts i PROJECT_OVERRIDES — heuristiken här är medvetet försiktig
// så att tomma repos inte råkar lyftas fram som pågående arbete.
function deriveStatus(repo: GhRepo): ProjectStatus {
  const topic = repo.topics?.find((t) => t.startsWith("status-"));
  if (topic) {
    const s = topic.replace("status-", "") as ProjectStatus;
    if (["building", "active", "coursework", "concept", "finished", "archived"].includes(s)) return s;
  }
  if (repo.archived) return "archived";
  const days = (Date.now() - new Date(repo.pushed_at).getTime()) / (1000 * 60 * 60 * 24);
  return days < 30 ? "active" : "finished";
}

export async function fetchProjects(): Promise<Project[]> {
  const repos = snapshot.repos as GhRepo[];

  const ghProjects: Project[] = [];
  for (const r of repos) {
    if (r.fork) continue;
    const ov = PROJECT_OVERRIDES[r.name] ?? {};
    if (ov.hidden) continue;

    const stack =
      ov.stack ??
      ([r.language, ...(r.topics ?? []).filter((t) => !t.startsWith("status-"))]
        .filter(Boolean)
        .slice(0, 4) as string[]);

    ghProjects.push({
      id: `gh-${r.id}`,
      title: ov.title ?? r.name,
      url: r.html_url,
      stack: stack.length ? stack : ["—"],
      status: ov.status ?? deriveStatus(r),
      blurb: ov.blurb ?? r.description ?? undefined,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      featured: ov.featured ?? false,
      source: "github",
    });
  }

  const manual: Project[] = MANUAL_PROJECTS.map((m, i) => ({
    id: `manual-${i}`,
    title: m.title,
    url: m.url,
    stack: m.stack,
    status: m.status,
    blurb: m.blurb,
    featured: m.featured ?? false,
    source: "manual" as const,
  }));

  return [...manual, ...ghProjects];
}

// --- Aktivitetsgraf (från byggtids-snapshoten, ingen tredjepartsproxy vid körning) ---
export interface ContribDay { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
export interface ContribData { total: number; days: ContribDay[] }

export async function fetchContributions(): Promise<ContribData> {
  const c = snapshot.contributions as ContribData | null;
  if (!c) throw new Error("aktivitetsdata saknas i snapshot");
  return c;
}
