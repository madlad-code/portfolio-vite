// Hämtar GitHub-data vid byggtid och skriver en statisk snapshot.
// Körs automatiskt före `npm run build` (prebuild). Misslyckas hämtningen
// behålls den incheckade snapshoten så att bygget aldrig faller på API-strul.
//
// Sätt GITHUB_TOKEN i miljön (t.ex. Netlify env vars) för högre rate limit —
// utan token gäller 60 anrop/timme per IP, vilket räcker för byggen men inte
// för klientsidiga anrop från besökare (därför görs detta vid byggtid alls).
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const USERNAME = "madlad-code";
const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "generated",
  "github-data.json",
);

const headers = { Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchRepos() {
  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`,
    { headers },
  );
  if (!res.ok) throw new Error(`GitHub repos: HTTP ${res.status}`);
  const repos = await res.json();
  // Spara bara fälten sajten använder — håller snapshoten liten och diffbar.
  return repos.map((r) => ({
    id: r.id,
    name: r.name,
    html_url: r.html_url,
    description: r.description,
    language: r.language,
    topics: r.topics ?? [],
    stargazers_count: r.stargazers_count,
    pushed_at: r.pushed_at,
    fork: r.fork,
    archived: r.archived,
  }));
}

async function fetchContributions() {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`,
  );
  if (!res.ok) throw new Error(`Contributions: HTTP ${res.status}`);
  const json = await res.json();
  return { total: json.total?.lastYear ?? 0, days: json.contributions ?? [] };
}

try {
  const [repos, contributions] = await Promise.all([
    fetchRepos(),
    fetchContributions().catch((e) => {
      console.warn(`⚠ aktivitetsgraf hoppades över: ${e.message}`);
      return null;
    }),
  ]);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(
    OUT,
    JSON.stringify({ fetchedAt: new Date().toISOString(), repos, contributions }, null, 2),
  );
  console.log(`✓ ${repos.length} repos → src/generated/github-data.json`);
} catch (e) {
  if (existsSync(OUT)) {
    console.warn(`⚠ hämtning misslyckades (${e.message}) — behåller befintlig snapshot`);
  } else {
    console.error(`✗ hämtning misslyckades och ingen snapshot finns: ${e.message}`);
    process.exit(1);
  }
}
