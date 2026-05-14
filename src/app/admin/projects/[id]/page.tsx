import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { updateProject, deleteProject } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Edit project</h1>
      <ProjectForm
        initial={{
          id: p.id,
          title: p.title,
          slug: p.slug,
          summary: p.summary,
          period: p.period ?? "",
          tech: p.tech.join(", "),
          highlights: p.highlights.join("\n"),
          link: p.link ?? "",
          coverUrl: p.coverUrl ?? "",
          featured: p.featured,
          order: p.order,
        }}
        action={updateProject.bind(null, id)}
        onDelete={deleteProject.bind(null, id)}
      />
    </div>
  );
}
