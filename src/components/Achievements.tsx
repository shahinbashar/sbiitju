import type { Achievement } from "@/lib/content";
import { Section } from "./Section";

export function Achievements({ achievements }: { achievements: Achievement[] }) {
  if (achievements.length === 0) return null;
  return (
    <Section id="achievements" eyebrow="05. Achievements" title="Recognition">
      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((a) => (
          <div
            key={a.title}
            className="rounded-lg border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-3 mb-3 text-cyan-400">
              <span className="text-2xl">🏆</span>
              {a.date ? (
                <p className="font-mono text-xs uppercase tracking-widest">{a.date}</p>
              ) : null}
            </div>
            <h3 className="text-white font-semibold text-lg mb-1">{a.title}</h3>
            {a.event ? <p className="text-slate-400 text-sm mb-3">{a.event}</p> : null}
            {a.detail ? (
              <p className="text-slate-300 text-sm leading-relaxed">{a.detail}</p>
            ) : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
