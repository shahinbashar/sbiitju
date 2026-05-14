import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PostForm } from "@/components/admin/PostForm";
import { updatePost, deletePost } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) notFound();

  const updateAction = updatePost.bind(null, id);
  const deleteAction = deletePost.bind(null, id);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">Edit post</h1>
      <PostForm
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? "",
          contentMd: post.contentMd,
          coverUrl: post.coverUrl ?? "",
          tags: post.tags.join(", "),
          type: post.type,
          published: post.published,
        }}
        action={updateAction}
        onDelete={deleteAction}
      />
    </div>
  );
}
