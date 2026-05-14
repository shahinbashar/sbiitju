"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const Input = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().optional(),
  summary: z.string().min(1),
  period: z.string().optional().nullable(),
  tech: z.string().optional(),
  highlights: z.string().optional(),
  link: z.string().url().optional().nullable().or(z.literal("")),
  coverUrl: z.string().url().optional().nullable().or(z.literal("")),
  featured: z.boolean(),
  order: z.coerce.number().int().default(0),
});

async function requireAuth() {
  const s = await auth();
  if (!s) throw new Error("Unauthorized");
}

function parse(fd: FormData) {
  return Input.parse({
    title: String(fd.get("title") ?? ""),
    slug: String(fd.get("slug") ?? "").trim() || undefined,
    summary: String(fd.get("summary") ?? ""),
    period: (fd.get("period") as string) || null,
    tech: (fd.get("tech") as string) || "",
    highlights: (fd.get("highlights") as string) || "",
    link: (fd.get("link") as string) || null,
    coverUrl: (fd.get("coverUrl") as string) || null,
    featured: fd.get("featured") === "on",
    order: fd.get("order") ?? 0,
  });
}

function listFrom(value: string | undefined, splitOnNewline = false) {
  if (!value) return [];
  const sep = splitOnNewline ? /\r?\n/ : ",";
  return value.split(sep).map((v) => v.trim()).filter(Boolean);
}

export async function createProject(fd: FormData) {
  await requireAuth();
  const d = parse(fd);
  const slug = (d.slug && slugify(d.slug)) || slugify(d.title);
  const p = await prisma.project.create({
    data: {
      title: d.title,
      slug,
      summary: d.summary,
      period: d.period || null,
      tech: listFrom(d.tech),
      highlights: listFrom(d.highlights, true),
      link: d.link || null,
      coverUrl: d.coverUrl || null,
      featured: d.featured,
      order: d.order,
    },
  });
  revalidatePath("/admin/projects");
  revalidatePath("/");
  redirect(`/admin/projects/${p.id}`);
}

export async function updateProject(id: string, fd: FormData) {
  await requireAuth();
  const d = parse(fd);
  const slug = (d.slug && slugify(d.slug)) || slugify(d.title);
  await prisma.project.update({
    where: { id },
    data: {
      title: d.title,
      slug,
      summary: d.summary,
      period: d.period || null,
      tech: listFrom(d.tech),
      highlights: listFrom(d.highlights, true),
      link: d.link || null,
      coverUrl: d.coverUrl || null,
      featured: d.featured,
      order: d.order,
    },
  });
  revalidatePath("/admin/projects");
  revalidatePath("/");
}

export async function deleteProject(id: string) {
  await requireAuth();
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
  revalidatePath("/");
  redirect("/admin/projects");
}
