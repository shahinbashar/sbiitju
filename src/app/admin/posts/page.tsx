import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      type: true,
      published: true,
      updatedAt: true,
      tags: true,
    },
  });

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Posts</h1>
          <p className="text-sm text-slate-400">Blog, articles, and thoughts.</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400"
        >
          New post
        </Link>
      </header>

      <ul className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-slate-900/40">
        {posts.length === 0 ? (
          <li className="p-6 text-sm text-slate-500">No posts yet.</li>
        ) : (
          posts.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <Link
                  href={`/admin/posts/${p.id}`}
                  className="block truncate text-slate-100 hover:text-cyan-300"
                >
                  {p.title}
                </Link>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {p.type} · {p.published ? "published" : "draft"} ·{" "}
                  {p.updatedAt.toLocaleDateString()}
                  {p.tags.length ? ` · ${p.tags.join(", ")}` : ""}
                </p>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
