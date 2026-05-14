import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Projects</h1>
          <p className="text-sm text-slate-400">Featured work and case studies.</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400"
        >
          New project
        </Link>
      </header>

      <ul className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-slate-900/40">
        {projects.length === 0 ? (
          <li className="p-6 text-sm text-slate-500">No projects yet.</li>
        ) : (
          projects.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <Link
                  href={`/admin/projects/${p.id}`}
                  className="block truncate text-slate-100 hover:text-cyan-300"
                >
                  {p.title}
                </Link>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {p.period ?? "—"} {p.featured ? "· featured" : ""}{" "}
                  {p.tech.length ? `· ${p.tech.join(", ")}` : ""}
                </p>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
