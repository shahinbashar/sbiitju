"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const PostInput = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().optional(),
  excerpt: z.string().max(400).optional().nullable(),
  contentMd: z.string().min(1),
  coverUrl: z.string().url().optional().nullable(),
  tags: z.string().optional(),
  type: z.enum(["BLOG", "ARTICLE", "THOUGHT"]),
  published: z.boolean(),
});

async function requireAuth() {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
}

function parseForm(formData: FormData) {
  const raw = {
    title: String(formData.get("title") ?? ""),
    slug: String(formData.get("slug") ?? "").trim() || undefined,
    excerpt: (formData.get("excerpt") as string) || null,
    contentMd: String(formData.get("contentMd") ?? ""),
    coverUrl: (formData.get("coverUrl") as string) || null,
    tags: (formData.get("tags") as string) || "",
    type: String(formData.get("type") ?? "BLOG") as "BLOG" | "ARTICLE" | "THOUGHT",
    published: formData.get("published") === "on",
  };
  return PostInput.parse(raw);
}

export async function createPost(formData: FormData) {
  await requireAuth();
  const data = parseForm(formData);
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const tags = data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const post = await prisma.post.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt || null,
      contentMd: data.contentMd,
      coverUrl: data.coverUrl || null,
      tags,
      type: data.type,
      published: data.published,
      publishedAt: data.published ? new Date() : null,
    },
  });
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  redirect(`/admin/posts/${post.id}`);
}

export async function updatePost(id: string, formData: FormData) {
  await requireAuth();
  const data = parseForm(formData);
  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) throw new Error("Not found");
  const slug = (data.slug && slugify(data.slug)) || slugify(data.title);
  const tags = data.tags ? data.tags.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const becamePublished = data.published && !existing.published;
  await prisma.post.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt || null,
      contentMd: data.contentMd,
      coverUrl: data.coverUrl || null,
      tags,
      type: data.type,
      published: data.published,
      publishedAt: becamePublished ? new Date() : data.published ? existing.publishedAt : null,
    },
  });
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
}

export async function deletePost(id: string) {
  await requireAuth();
  await prisma.post.delete({ where: { id } });
  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  redirect("/admin/posts");
}
