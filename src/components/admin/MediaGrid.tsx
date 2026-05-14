"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteMedia } from "@/app/admin/media/actions";

type Item = { id: string; url: string; alt: string | null };

export function MediaGrid({ items }: { items: Item[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    try {
      for (const f of Array.from(files)) {
        const fd = new FormData();
        fd.set("file", f);
        await fetch("/api/admin/upload", { method: "POST", body: fd });
      }
      router.refresh();
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function onDelete(id: string) {
    if (!confirm("Delete this media?")) return;
    startTransition(() => deleteMedia(id));
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
        <label className="text-sm text-slate-300">
          Upload (multiple allowed)
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={onUpload}
            className="mt-2 block text-xs text-slate-400"
          />
        </label>
        {uploading ? <p className="mt-2 text-xs text-cyan-300">Uploading…</p> : null}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">No media yet.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((m) => (
            <li key={m.id} className="group relative overflow-hidden rounded-xl border border-white/10">
              <img src={m.url} alt={m.alt ?? ""} className="aspect-square w-full object-cover" />
              <div className="absolute inset-0 flex items-end justify-between bg-black/50 p-2 opacity-0 transition group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(m.url)}
                  className="rounded bg-white/10 px-2 py-1 text-xs text-white hover:bg-white/20"
                >
                  Copy URL
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => onDelete(m.id)}
                  className="rounded bg-red-500/80 px-2 py-1 text-xs text-white hover:bg-red-500 disabled:opacity-60"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
