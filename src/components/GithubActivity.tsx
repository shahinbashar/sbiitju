import type { GithubEvent } from "@/lib/github";
import { Section } from "./Section";

function relative(iso: string) {
  const d = new Date(iso).getTime();
  const diff = Date.now() - d;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const h = Math.floor(mins / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

export function GithubActivity({
  events,
  username,
}: {
  events: GithubEvent[];
  username: string;
}) {
  if (events.length === 0) return null;
  return (
    <Section id="github" eyebrow="06. Activity" title="GitHub activity">
      <ul className="divide-y divide-white/5 rounded-xl border border-white/10 bg-white/[0.02]">
        {events.map((e) => (
          <li key={e.id} className="flex items-start gap-4 p-4">
            <span className="mt-1 inline-block size-2 rounded-full bg-cyan-400" />
            <div className="min-w-0 flex-1">
              <a
                href={e.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm text-cyan-300 hover:text-cyan-200"
              >
                {e.repo}
              </a>
              <p className="text-sm text-slate-300">{e.summary}</p>
            </div>
            <span className="font-mono text-xs text-slate-500">{relative(e.createdAt)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-cyan-400 hover:text-cyan-300"
        >
          @{username} on GitHub →
        </a>
      </p>
    </Section>
  );
}
