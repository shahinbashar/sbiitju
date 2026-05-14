import { Section } from "./Section";

type ProjectItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  period: string;
  tech: string[];
  highlights: string[];
  link: string | null;
  coverUrl: string | null;
};

export function Projects({ projects }: { projects: ProjectItem[] }) {
  return (
    <Section id="projects" eyebrow="04. Projects" title="Things I've built">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.id}
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-400/30 hover:bg-white/[0.04] transition"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-white font-semibold text-lg leading-snug group-hover:text-cyan-300 transition">
                {p.title}
              </h3>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open project link"
                  className="text-slate-400 hover:text-cyan-400 transition text-sm"
                >
                  ↗
                </a>
              )}
            </div>
            {p.period ? (
              <p className="font-mono text-xs text-slate-500 mb-4">{p.period}</p>
            ) : null}
            <p className="text-slate-300 text-sm leading-relaxed mb-4">{p.summary}</p>
            {p.highlights.length > 0 ? (
              <ul className="space-y-1.5 mb-5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-slate-400">
                    <span className="text-cyan-400 mt-0.5">▹</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {p.tech.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
