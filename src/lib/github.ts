export type GithubEvent = {
  id: string;
  type: string;
  repo: string;
  createdAt: string;
  url: string;
  summary: string;
};

type RawEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    action?: string;
    ref?: string;
    ref_type?: string;
    commits?: { message: string }[];
    pull_request?: { title?: string; html_url?: string };
    issue?: { title?: string; html_url?: string; number?: number };
    release?: { name?: string; tag_name?: string; html_url?: string };
  };
};

function summarize(e: RawEvent): string {
  const p = e.payload;
  switch (e.type) {
    case "PushEvent": {
      const n = p.commits?.length ?? 0;
      const first = p.commits?.[0]?.message?.split("\n")[0] ?? "";
      return `Pushed ${n} commit${n === 1 ? "" : "s"}${first ? `: ${first}` : ""}`;
    }
    case "CreateEvent":
      return `Created ${p.ref_type ?? "ref"}${p.ref ? ` ${p.ref}` : ""}`;
    case "PullRequestEvent":
      return `${p.action ?? "updated"} PR: ${p.pull_request?.title ?? ""}`;
    case "IssuesEvent":
      return `${p.action ?? "updated"} issue: ${p.issue?.title ?? ""}`;
    case "WatchEvent":
      return "Starred";
    case "ForkEvent":
      return "Forked";
    case "ReleaseEvent":
      return `Released ${p.release?.name ?? p.release?.tag_name ?? ""}`;
    default:
      return e.type.replace(/Event$/, "");
  }
}

export async function getGithubActivity(limit = 10): Promise<GithubEvent[]> {
  const username = process.env.GITHUB_USERNAME;
  if (!username) return [];
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=${limit}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        "User-Agent": "sbiitju-portfolio",
      },
      next: { revalidate: 600 },
    },
  );
  if (!res.ok) return [];
  const data = (await res.json()) as RawEvent[];
  return data.slice(0, limit).map((e) => ({
    id: e.id,
    type: e.type,
    repo: e.repo.name,
    createdAt: e.created_at,
    url: `https://github.com/${e.repo.name}`,
    summary: summarize(e),
  }));
}
