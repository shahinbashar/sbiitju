import type { PublicProfile } from "@/lib/content";

export function Contact({ profile }: { profile: PublicProfile }) {
  return (
    <section id="contact" className="scroll-mt-24 py-32 border-t border-white/5">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400 mb-4">
          07. What&apos;s next
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-5">
          Get in touch
        </h2>
        <p className="text-slate-400 text-lg leading-relaxed mb-10">
          I&apos;m always open to discussing mobile engineering work, interesting
          product ideas, or opportunities to collaborate. Drop a message — I&apos;ll
          get back to you.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="inline-block px-8 py-4 rounded-md border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 transition font-mono"
        >
          Say hello
        </a>
        <div className="mt-16 flex items-center justify-center gap-6 text-slate-500 text-sm">
          {profile.github ? (
            <>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition"
              >
                GitHub
              </a>
              <span>·</span>
            </>
          ) : null}
          {profile.linkedin ? (
            <>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition"
              >
                LinkedIn
              </a>
              <span>·</span>
            </>
          ) : null}
          <a href={`mailto:${profile.email}`} className="hover:text-cyan-400 transition">
            {profile.email}
          </a>
        </div>
        <p className="mt-10 font-mono text-xs text-slate-600">
          Built with Next.js, Tailwind CSS &amp; deployed on Vercel
        </p>
      </div>
    </section>
  );
}
