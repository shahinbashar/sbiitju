import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const [posts, projects, media, latestPosts] = await Promise.all([
    prisma.post.count(),
    prisma.project.count(),
    prisma.media.count(),
    prisma.post.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: { id: true, title: true, type: true, published: true, updatedAt: true },
    }),
  ]);

  const stats = [
    { label: "Posts", value: posts, href: "/admin/posts" },
    { label: "Projects", value: projects, href: "/admin/projects" },
    { label: "Media", value: media, href: "/admin/media" },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-semibold text-white">Overview</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage portfolio content, posts, and media.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 transition hover:border-cyan-400/60 hover:bg-slate-900/70"
          >
            <p className="text-xs uppercase tracking-wider text-slate-400">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{s.value}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent posts</h2>
          <Link href="/admin/posts/new" className="text-sm text-cyan-400 hover:underline">
            New post
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-white/5">
          {latestPosts.length === 0 ? (
            <li className="py-6 text-sm text-slate-500">No posts yet.</li>
          ) : (
            latestPosts.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                <Link href={`/admin/posts/${p.id}`} className="text-slate-200 hover:text-white">
                  {p.title}
                </Link>
                <span className="text-xs uppercase text-slate-500">
                  {p.type} {p.published ? "• live" : "• draft"}
                </span>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
