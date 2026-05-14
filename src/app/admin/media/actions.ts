"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { del } from "@vercel/blob";
import { revalidatePath } from "next/cache";

export async function deleteMedia(id: string) {
  const s = await auth();
  if (!s) throw new Error("Unauthorized");
  const m = await prisma.media.findUnique({ where: { id } });
  if (!m) return;
  try {
    await del(m.url);
  } catch {
    // ignore blob delete failures so DB stays consistent
  }
  await prisma.media.delete({ where: { id } });
  revalidatePath("/admin/media");
}
