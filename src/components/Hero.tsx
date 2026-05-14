import Link from "next/link";
import type { PublicProfile } from "@/lib/content";

export function Hero({ profile }: { profile: PublicProfile }) {
  return (
    <section id="top" className="relative pt-32 pb-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="fade-up max-w-3xl">
          <p className="font-mono text-sm text-cyan-400 mb-5">Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.05]">
            {profile.name}.
          </h1>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-slate-400 leading-[1.1]">
            I share what I build & learn.
          </h2>
          <p className="mt-7 text-slate-400 text-lg max-w-2xl leading-relaxed">
            {profile.role}
            {profile.company ? (
              <>
                {" "}at <span className="text-cyan-300">{profile.company}</span>
              </>
            ) : null}
            . {profile.bio}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-md border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition font-mono text-sm"
            >
              View my work
            </a>
            <Link
              href="/blog"
              className="px-6 py-3 rounded-md border border-white/10 text-slate-200 hover:bg-white/5 transition font-mono text-sm"
            >
              Read the blog
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="px-6 py-3 rounded-md bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition font-mono text-sm font-medium"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
