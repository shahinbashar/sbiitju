import Link from "next/link";
import { Section } from "./Section";

type Item = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  tags: string[];
  type: "BLOG" | "ARTICLE" | "THOUGHT";
  publishedAt: Date | null;
};

function fmt(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function PostsTeaser({ posts }: { posts: Item[] }) {
  if (posts.length === 0) return null;
  return (
    <Section id="writing" eyebrow="05. Writing" title="Recent thoughts & posts">
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((p) => (
          <Link
            key={p.id}
            href={`/blog/${p.slug}`}
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-400/30 hover:bg-white/[0.04] transition"
          >
            <p className="font-mono text-xs text-cyan-400 mb-3">
              {p.type} · {fmt(p.publishedAt)}
            </p>
            <h3 className="text-white font-semibold text-lg group-hover:text-cyan-300 transition">
              {p.title}
            </h3>
            {p.excerpt ? (
              <p className="mt-3 text-slate-400 text-sm leading-relaxed line-clamp-3">
                {p.excerpt}
              </p>
            ) : null}
            {p.tags.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-slate-400"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            ) : null}
          </Link>
        ))}
      </div>
      <div className="mt-8">
        <Link
          href="/blog"
          className="font-mono text-sm text-cyan-400 hover:text-cyan-300 transition"
        >
          All posts →
        </Link>
      </div>
    </Section>
  );
}
