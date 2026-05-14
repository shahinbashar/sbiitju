import type { Experience as ExperienceItem } from "@/lib/content";
import { Section } from "./Section";

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  return (
    <Section id="experience" eyebrow="03. Experience" title="Where I've worked">
      <ol className="relative border-l border-white/10 ml-3">
        {experience.map((e, i) => (
          <li key={i} className="mb-10 ml-6">
            <span className="absolute -left-2 mt-1.5 size-4 rounded-full bg-cyan-400 ring-4 ring-slate-950" />
            <p className="font-mono text-xs text-cyan-400 mb-1">{e.period}</p>
            <h3 className="text-white text-lg font-semibold">{e.role}</h3>
            <p className="text-slate-400">{e.org}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
