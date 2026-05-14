import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "file missing" }, { status: 400 });
  }
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "file too large (max 10MB)" }, { status: 413 });
  }

  const ext = file.name.split(".").pop() ?? "bin";
  const pathname = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const blob = await put(pathname, file, { access: "public", contentType: file.type });

  await prisma.media.create({
    data: {
      url: blob.url,
      pathname: blob.pathname,
      contentType: file.type,
      size: file.size,
      alt: file.name,
    },
  });

  return NextResponse.json({ url: blob.url, pathname: blob.pathname });
}
