import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { Nav } from "@/components/Nav";
import { getPostBySlug } from "@/lib/content";

export const revalidate = 60;

function fmt(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPostBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt ?? undefined,
    openGraph: {
      title: p.title,
      description: p.excerpt ?? undefined,
      images: p.coverUrl ? [p.coverUrl] : undefined,
      type: "article",
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-6 pt-28 pb-24">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-400 mb-3">
          {post.type} · {fmt(post.publishedAt)}
        </p>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
          {post.title}
        </h1>
        {post.tags.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-slate-400"
              >
                #{t}
              </span>
            ))}
          </div>
        ) : null}
        {post.coverUrl ? (
          <img
            src={post.coverUrl}
            alt={post.title}
            className="mt-8 aspect-video w-full rounded-xl object-cover"
          />
        ) : null}

        <article className="prose prose-invert prose-cyan mt-10 max-w-none prose-headings:tracking-tight prose-pre:bg-slate-900/70 prose-pre:border prose-pre:border-white/10 prose-a:text-cyan-300">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {post.contentMd}
          </ReactMarkdown>
        </article>
      </main>
    </>
  );
}
