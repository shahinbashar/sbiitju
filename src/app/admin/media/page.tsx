import { prisma } from "@/lib/prisma";
import { MediaGrid } from "@/components/admin/MediaGrid";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const media = await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-white">Media</h1>
        <p className="text-sm text-slate-400">Uploaded images and assets.</p>
      </header>
      <MediaGrid items={media.map((m) => ({ id: m.id, url: m.url, alt: m.alt }))} />
    </div>
  );
}
