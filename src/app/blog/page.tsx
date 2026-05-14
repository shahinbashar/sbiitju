import Link from "next/link";
import { Nav } from "@/components/Nav";
import { getPosts } from "@/lib/content";

export const revalidate = 60;

type Tab = "ALL" | "BLOG" | "ARTICLE" | "THOUGHT";
const TABS: { id: Tab; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "BLOG", label: "Blog" },
  { id: "ARTICLE", label: "Articles" },
  { id: "THOUGHT", label: "Thoughts" },
];

function fmt(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const sp = await searchParams;
  const active = (sp.type?.toUpperCase() as Tab) ?? "ALL";
  const posts = await getPosts(active === "ALL" ? undefined : active);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-6 pt-28 pb-24">
        <header className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400 mb-3">
            Writing
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold text-white">
            Thoughts, articles &amp; notes
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            Knowledge sharing — what I learn, build, and ship.
          </p>
        </header>

        <nav className="mb-8 flex flex-wrap gap-2 text-sm">
          {TABS.map((t) => (
            <Link
              key={t.id}
              href={t.id === "ALL" ? "/blog" : `/blog?type=${t.id.toLowerCase()}`}
              className={`rounded-full border px-3 py-1 ${
                active === t.id
                  ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>

        {posts.length === 0 ? (
          <p className="text-slate-500">Nothing here yet.</p>
        ) : (
          <ul className="space-y-6">
            {posts.map((p) => (
              <li
                key={p.id}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-400/30 transition"
              >
                <p className="font-mono text-xs text-cyan-400 mb-2">
                  {p.type} · {fmt(p.publishedAt)}
                </p>
                <Link href={`/blog/${p.slug}`} className="block">
                  <h2 className="text-2xl font-semibold text-white hover:text-cyan-300 transition">
                    {p.title}
                  </h2>
                  {p.excerpt ? (
                    <p className="mt-3 text-slate-400 leading-relaxed">{p.excerpt}</p>
                  ) : null}
                </Link>
                {p.tags.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-slate-400"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
