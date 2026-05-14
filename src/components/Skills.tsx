import { professionalSkills, englishSkills } from "@/lib/data";
import type { Skill } from "@/lib/content";
import { Section } from "./Section";

function Bar({ level, max = 10 }: { level: number; max?: number }) {
  const pct = (level / max) * 100;
  return (
    <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function Stars({ level, max = 5 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1 text-cyan-400">
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} className={i < level ? "" : "text-slate-700"}>
          ★
        </span>
      ))}
    </div>
  );
}

export function Skills({ technicalSkills }: { technicalSkills: Skill[] }) {
  return (
    <Section id="skills" eyebrow="02. Skills" title="What I work with">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="rounded-lg border border-white/10 p-6 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-5">Technical</h3>
          <ul className="space-y-4">
            {technicalSkills.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-200">{s.name}</span>
                  <span className="font-mono text-slate-500">{s.level}/10</span>
                </div>
                <Bar level={s.level} />
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-white/10 p-6 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-5">Professional</h3>
          <ul className="space-y-4">
            {professionalSkills.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-200">
                    {s.name}{" "}
                    <span className="text-cyan-400 text-xs">— {s.tag}</span>
                  </span>
                  <span className="font-mono text-slate-500">{s.level}/10</span>
                </div>
                <Bar level={s.level} />
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-white/10 p-6 bg-white/[0.02]">
          <h3 className="text-white font-semibold mb-5">English</h3>
          <ul className="space-y-4">
            {englishSkills.map((s) => (
              <li key={s.name} className="flex items-center justify-between">
                <span className="text-slate-200 text-sm">{s.name}</span>
                <Stars level={s.level} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
