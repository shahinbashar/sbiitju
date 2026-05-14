"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Props = {
  initial?: {
    id?: string;
    title: string;
    slug: string;
    summary: string;
    period: string;
    tech: string;
    highlights: string;
    link: string;
    coverUrl: string;
    featured: boolean;
    order: number;
  };
  action: (formData: FormData) => Promise<void>;
  onDelete?: () => Promise<void>;
};

export function ProjectForm({ initial, action, onDelete }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? "");
  const [uploading, setUploading] = useState(false);

  async function onCover(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.set("file", f);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (j?.url) setCoverUrl(j.url);
    } finally {
      setUploading(false);
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("coverUrl", coverUrl);
    startTransition(async () => {
      await action(fd);
      router.refresh();
    });
  }

  function onDeleteClick() {
    if (!onDelete) return;
    if (!confirm("Delete this project?")) return;
    startTransition(async () => onDelete());
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Title
          <input
            name="title"
            required
            defaultValue={initial?.title}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
        <label className="text-sm text-slate-300">
          Slug
          <input
            name="slug"
            defaultValue={initial?.slug}
            placeholder="auto from title"
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
      </div>

      <label className="block text-sm text-slate-300">
        Summary
        <textarea
          name="summary"
          required
          rows={3}
          defaultValue={initial?.summary}
          className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Period
          <input
            name="period"
            defaultValue={initial?.period}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
        <label className="text-sm text-slate-300">
          Link
          <input
            name="link"
            type="url"
            defaultValue={initial?.link}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
      </div>

      <label className="block text-sm text-slate-300">
        Tech (comma separated)
        <input
          name="tech"
          defaultValue={initial?.tech}
          className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
        />
      </label>

      <label className="block text-sm text-slate-300">
        Highlights (one per line)
        <textarea
          name="highlights"
          rows={5}
          defaultValue={initial?.highlights}
          className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
        />
      </label>

      <div className="text-sm text-slate-300">
        Cover image
        <div className="mt-1 flex items-center gap-3">
          <input type="file" accept="image/*" onChange={onCover} className="text-xs" />
          {uploading ? <span className="text-xs text-cyan-300">Uploading…</span> : null}
        </div>
        {coverUrl ? (
          <img src={coverUrl} alt="" className="mt-2 h-20 w-32 rounded object-cover" />
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={initial?.featured}
            className="size-4 rounded border-white/20 bg-slate-950"
          />
          Featured
        </label>
        <label className="text-sm text-slate-300">
          Order
          <input
            type="number"
            name="order"
            defaultValue={initial?.order ?? 0}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
        >
          {pending ? "Saving…" : initial?.id ? "Save changes" : "Create project"}
        </button>
        {onDelete ? (
          <button
            type="button"
            onClick={onDeleteClick}
            disabled={pending}
            className="rounded-lg border border-red-400/30 px-4 py-2 text-sm text-red-300 hover:bg-red-500/10"
          >
            Delete
          </button>
        ) : null}
      </div>
    </form>
  );
}
