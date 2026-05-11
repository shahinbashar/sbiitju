import { profile, education, training } from "@/lib/data";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="01. About" title="A bit about me">
      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 space-y-5 text-slate-300 leading-relaxed">
          <p>{profile.bio}</p>
          <p>
            Currently building <span className="text-cyan-300">Choice Legacy</span>,
            a beauty & personal care commerce app, while leading architecture and
            mentoring teammates at Brain Station 23.
          </p>
          <p>
            Over the years I&apos;ve shipped corporate banking platforms,
            offline-first sales automation tools running for thousands of
            concurrent users, eco-friendly service apps, and financial market
            visualization software.
          </p>
        </div>
        <aside className="space-y-6">
          <div className="rounded-lg border border-white/10 p-5 bg-white/[0.02]">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              Education
            </p>
            <p className="text-white font-medium">{education.degree}</p>
            <p className="text-slate-400 text-sm">{education.school}</p>
            <p className="text-slate-500 text-sm">Class of {education.year}</p>
          </div>
          <div className="rounded-lg border border-white/10 p-5 bg-white/[0.02]">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
              Training
            </p>
            <ul className="space-y-2">
              {training.map((t) => (
                <li key={t} className="text-slate-400 text-sm leading-relaxed">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}
