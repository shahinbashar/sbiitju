import type { ReactNode } from "react";
import Link from "next/link";
import { auth, signOut } from "@/lib/auth";

async function signOutAction() {
  "use server";
  await signOut({ redirectTo: "/admin/login" });
}

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/media", label: "Media" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  if (!session) {
    return <div className="min-h-screen bg-slate-950 text-slate-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-60 border-r border-white/10 bg-slate-900/60 p-4 backdrop-blur md:block">
        <Link href="/admin" className="text-lg font-semibold text-white">
          Dashboard
        </Link>
        <nav className="mt-8 flex flex-col gap-1 text-sm">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-slate-300 hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <form action={signOutAction} className="mt-8">
          <button
            type="submit"
            className="w-full rounded-md border border-white/10 px-3 py-2 text-sm text-slate-300 hover:bg-white/5"
          >
            Sign out
          </button>
        </form>
        <p className="mt-6 break-all text-xs text-slate-500">
          {session.user?.email}
        </p>
      </aside>
      <main className="md:pl-60">
        <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>
      </main>
    </div>
  );
}
