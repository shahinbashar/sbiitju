import { prisma } from "@/lib/prisma";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { updateProfile } from "./actions";

export const dynamic = "force-dynamic";

function jsonString(v: unknown, fallback = "[]") {
  if (v == null) return fallback;
  return JSON.stringify(v, null, 2);
}

export default async function AdminProfilePage() {
  const p = await prisma.profile.findUnique({ where: { id: "singleton" } });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-white">Profile</h1>
        <p className="text-sm text-slate-400">
          Public profile, bio, socials, skills, experience, achievements.
        </p>
      </header>

      <ProfileForm
        action={updateProfile}
        initial={{
          name: p?.name ?? "",
          role: p?.role ?? "",
          company: p?.company ?? "",
          email: p?.email ?? "",
          location: p?.location ?? "",
          bio: p?.bio ?? "",
          avatarUrl: p?.avatarUrl ?? "",
          github: p?.github ?? "",
          linkedin: p?.linkedin ?? "",
          twitter: p?.twitter ?? "",
          website: p?.website ?? "",
          skillsJson: jsonString(p?.skills),
          experienceJson: jsonString(p?.experience),
          achievementsJson: jsonString(p?.achievements),
        }}
      />
    </div>
  );
}
