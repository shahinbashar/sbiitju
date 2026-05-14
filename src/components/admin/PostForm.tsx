"use client";

import dynamic from "next/dynamic";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

type PostFormProps = {
  initial?: {
    id?: string;
    title: string;
    slug: string;
    excerpt: string;
    contentMd: string;
    coverUrl: string;
    tags: string;
    type: "BLOG" | "ARTICLE" | "THOUGHT";
    published: boolean;
  };
  action: (formData: FormData) => Promise<void>;
  onDelete?: () => Promise<void>;
};

const EMPTY = {
  title: "",
  slug: "",
  excerpt: "",
  contentMd: "",
  coverUrl: "",
  tags: "",
  type: "BLOG" as const,
  published: false,
};

export function PostForm({ initial, action, onDelete }: PostFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [content, setContent] = useState(initial?.contentMd ?? EMPTY.contentMd);
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? "");
  const [uploading, setUploading] = useState(false);

  async function onCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.set("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (json?.url) setCoverUrl(json.url);
    } finally {
      setUploading(false);
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("contentMd", content);
    fd.set("coverUrl", coverUrl);
    startTransition(async () => {
      await action(fd);
      router.refresh();
    });
  }

  function onDeleteClick() {
    if (!onDelete) return;
    if (!confirm("Delete this post? This cannot be undone.")) return;
    startTransition(async () => {
      await onDelete();
    });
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
          Slug (optional)
          <input
            name="slug"
            defaultValue={initial?.slug}
            placeholder="auto from title"
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Type
          <select
            name="type"
            defaultValue={initial?.type ?? "BLOG"}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          >
            <option value="BLOG">Blog</option>
            <option value="ARTICLE">Article</option>
            <option value="THOUGHT">Thought</option>
          </select>
        </label>
        <label className="text-sm text-slate-300">
          Tags (comma separated)
          <input
            name="tags"
            defaultValue={initial?.tags}
            className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
          />
        </label>
      </div>

      <label className="block text-sm text-slate-300">
        Excerpt
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={initial?.excerpt}
          className="mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white"
        />
      </label>

      <div className="text-sm text-slate-300">
        Cover image
        <div className="mt-1 flex items-center gap-3">
          <input
            type="file"
            accept="image/*"
            onChange={onCoverChange}
            className="text-xs text-slate-400"
          />
          {uploading ? <span className="text-xs text-cyan-300">Uploading…</span> : null}
        </div>
        {coverUrl ? (
          <div className="mt-2 flex items-center gap-3">
            <img src={coverUrl} alt="" className="h-16 w-24 rounded object-cover" />
            <button
              type="button"
              onClick={() => setCoverUrl("")}
              className="text-xs text-slate-400 hover:text-red-300"
            >
              Remove
            </button>
          </div>
        ) : null}
      </div>

      <div className="text-sm text-slate-300" data-color-mode="dark">
        Content (Markdown)
        <div className="mt-1 overflow-hidden rounded-lg border border-white/10">
          <MDEditor
            value={content}
            onChange={(v) => setContent(v ?? "")}
            height={460}
            preview="edit"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-300">
        <input
          type="checkbox"
          name="published"
          defaultChecked={initial?.published}
          className="size-4 rounded border-white/20 bg-slate-950"
        />
        Published
      </label>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
        >
          {pending ? "Saving…" : initial?.id ? "Save changes" : "Create post"}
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
