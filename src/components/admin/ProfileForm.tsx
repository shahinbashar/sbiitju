"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

type Initial = {
  name: string;
  role: string;
  company: string;
  email: string;
  location: string;
  bio: string;
  avatarUrl: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
  skillsJson: string;
  experienceJson: string;
  achievementsJson: string;
};

export function ProfileForm({
  initial,
  action,
}: {
  initial: Initial;
  action: (fd: FormData) => Promise<void>;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [avatarUrl, setAvatarUrl] = useState(initial.avatarUrl);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.set("file", f);
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (j?.url) setAvatarUrl(j.url);
    } finally {
      setUploading(false);
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    const fd = new FormData(e.currentTarget);
    fd.set("avatarUrl", avatarUrl);
    startTransition(async () => {
      try {
        await action(fd);
        router.refresh();
      } catch (e) {
        setErr((e as Error).message);
      }
    });
  }

  const inputCls =
    "mt-1 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white";
  const labelCls = "text-sm text-slate-300";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelCls}>
          Name
          <input name="name" required defaultValue={initial.name} className={inputCls} />
        </label>
        <label className={labelCls}>
          Role
          <input name="role" required defaultValue={initial.role} className={inputCls} />
        </label>
        <label className={labelCls}>
          Company
          <input name="company" defaultValue={initial.company} className={inputCls} />
        </label>
        <label className={labelCls}>
          Email
          <input name="email" type="email" required defaultValue={initial.email} className={inputCls} />
        </label>
        <label className={labelCls}>
          Location
          <input name="location" defaultValue={initial.location} className={inputCls} />
        </label>
        <label className={labelCls}>
          Website
          <input name="website" type="url" defaultValue={initial.website} className={inputCls} />
        </label>
        <label className={labelCls}>
          GitHub URL
          <input name="github" type="url" defaultValue={initial.github} className={inputCls} />
        </label>
        <label className={labelCls}>
          LinkedIn URL
          <input name="linkedin" type="url" defaultValue={initial.linkedin} className={inputCls} />
        </label>
        <label className={labelCls}>
          Twitter URL
          <input name="twitter" type="url" defaultValue={initial.twitter} className={inputCls} />
        </label>
      </div>

      <label className={`block ${labelCls}`}>
        Bio
        <textarea name="bio" required rows={4} defaultValue={initial.bio} className={inputCls} />
      </label>

      <div className={labelCls}>
        Avatar
        <div className="mt-1 flex items-center gap-3">
          <input type="file" accept="image/*" onChange={onAvatar} className="text-xs" />
          {uploading ? <span className="text-xs text-cyan-300">Uploading…</span> : null}
        </div>
        {avatarUrl ? (
          <img src={avatarUrl} alt="" className="mt-2 size-20 rounded-full object-cover" />
        ) : null}
      </div>

      <label className={`block ${labelCls}`}>
        Skills (JSON array)
        <textarea
          name="skillsJson"
          rows={5}
          defaultValue={initial.skillsJson}
          className={`${inputCls} font-mono text-xs`}
          placeholder='[{"name":"Flutter","level":9}]'
        />
      </label>
      <label className={`block ${labelCls}`}>
        Experience (JSON array)
        <textarea
          name="experienceJson"
          rows={6}
          defaultValue={initial.experienceJson}
          className={`${inputCls} font-mono text-xs`}
          placeholder='[{"role":"SE I","org":"BS23","period":"Mar 2022 — Present"}]'
        />
      </label>
      <label className={`block ${labelCls}`}>
        Achievements (JSON array)
        <textarea
          name="achievementsJson"
          rows={5}
          defaultValue={initial.achievementsJson}
          className={`${inputCls} font-mono text-xs`}
          placeholder='[{"title":"Champion","event":"...","date":"Jan 2020","detail":"..."}]'
        />
      </label>

      {err ? (
        <p className="rounded-md bg-red-500/15 px-3 py-2 text-sm text-red-300">{err}</p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
