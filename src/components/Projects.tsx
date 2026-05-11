import { projects } from "@/lib/data";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="04. Projects"
      title="Things I've built"
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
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
            <p className="font-mono text-xs text-slate-500 mb-4">{p.period}</p>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {p.summary}
            </p>
            <ul className="space-y-1.5 mb-5">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-slate-400">
                  <span className="text-cyan-400 mt-0.5">▹</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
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
          </article>
        ))}
      </div>
    </Section>
  );
}
