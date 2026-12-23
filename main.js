const args = process.argv.slice(2);
function getArg(name, fallback) { const i = args.indexOf(name); return i === -1 ? fallback : args[i + 1]; }
const duration = getArg("--duration", "week");
const limit = Number(getArg("--limit", "10"));
const days = { day: 1, week: 7, month: 30, year: 365 };
if (!days[duration] || !Number.isInteger(limit) || limit < 1) { console.log("duration must be day, week, month, or year and limit must be a positive number"); process.exit(1); }
async function getTrending() {
  try {
    const since = new Date(Date.now() - days[duration] * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const query = encodeURIComponent(`created:>${since}`);
    const response = await fetch(`https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=${limit}`, { headers: { accept: "application/vnd.github+json", "user-agent": "github-trending-cli" } });
    if (!response.ok) { console.log(response.status); process.exit(1); }
    const data = await response.json();
    for (const repo of data.items) console.log(`${repo.full_name} | stars: ${repo.stargazers_count} | language: ${repo.language || "unknown"} | ${repo.description || ""}`);
  } catch (error) { console.log(error.message); process.exit(1); }
}
getTrending();
