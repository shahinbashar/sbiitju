import { ReactNode } from "react";

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-24 py-24 border-t border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          {eyebrow && (
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400 mb-3">
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
