import Link from "next/link";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-slate-950/60 border-b border-white/5">
      <nav className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-mono text-sm text-cyan-400 hover:text-cyan-300 transition">
          sbiitju<span className="text-slate-500">.dev</span>
        </Link>
        <ul className="hidden md:flex items-center gap-7 text-sm text-slate-300">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-cyan-400 transition">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#contact"
          className="text-sm px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 hover:bg-cyan-400/20 transition"
        >
          Hire me
        </Link>
      </nav>
    </header>
  );
}
