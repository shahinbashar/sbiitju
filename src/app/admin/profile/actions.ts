"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const SkillSchema = z.object({ name: z.string(), level: z.number().min(0).max(10) });
const ExperienceSchema = z.object({
  role: z.string(),
  org: z.string(),
  period: z.string(),
});
const AchievementSchema = z.object({
  title: z.string(),
  event: z.string().optional(),
  date: z.string().optional(),
  detail: z.string().optional(),
});

const Input = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  company: z.string().optional().nullable(),
  email: z.string().email(),
  location: z.string().optional().nullable(),
  bio: z.string().min(1),
  avatarUrl: z.string().url().optional().nullable().or(z.literal("")),
  github: z.string().url().optional().nullable().or(z.literal("")),
  linkedin: z.string().url().optional().nullable().or(z.literal("")),
  twitter: z.string().url().optional().nullable().or(z.literal("")),
  website: z.string().url().optional().nullable().or(z.literal("")),
  skillsJson: z.string().optional(),
  experienceJson: z.string().optional(),
  achievementsJson: z.string().optional(),
});

function parseJSON<T>(raw: string | undefined, schema: z.ZodType<T>): T[] {
  if (!raw?.trim()) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error("expected array");
    return data.map((item) => schema.parse(item));
  } catch (e) {
    throw new Error(`Invalid JSON: ${(e as Error).message}`);
  }
}

export async function updateProfile(fd: FormData) {
  const s = await auth();
  if (!s) throw new Error("Unauthorized");

  const d = Input.parse({
    name: String(fd.get("name") ?? ""),
    role: String(fd.get("role") ?? ""),
    company: (fd.get("company") as string) || null,
    email: String(fd.get("email") ?? ""),
    location: (fd.get("location") as string) || null,
    bio: String(fd.get("bio") ?? ""),
    avatarUrl: (fd.get("avatarUrl") as string) || null,
    github: (fd.get("github") as string) || null,
    linkedin: (fd.get("linkedin") as string) || null,
    twitter: (fd.get("twitter") as string) || null,
    website: (fd.get("website") as string) || null,
    skillsJson: fd.get("skillsJson") as string,
    experienceJson: fd.get("experienceJson") as string,
    achievementsJson: fd.get("achievementsJson") as string,
  });

  const skills = parseJSON(d.skillsJson, SkillSchema);
  const experience = parseJSON(d.experienceJson, ExperienceSchema);
  const achievements = parseJSON(d.achievementsJson, AchievementSchema);

  await prisma.profile.upsert({
    where: { id: "singleton" },
    update: {
      name: d.name,
      role: d.role,
      company: d.company || null,
      email: d.email,
      location: d.location || null,
      bio: d.bio,
      avatarUrl: d.avatarUrl || null,
      github: d.github || null,
      linkedin: d.linkedin || null,
      twitter: d.twitter || null,
      website: d.website || null,
      skills,
      experience,
      achievements,
    },
    create: {
      id: "singleton",
      name: d.name,
      role: d.role,
      company: d.company || null,
      email: d.email,
      location: d.location || null,
      bio: d.bio,
      avatarUrl: d.avatarUrl || null,
      github: d.github || null,
      linkedin: d.linkedin || null,
      twitter: d.twitter || null,
      website: d.website || null,
      skills,
      experience,
      achievements,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/profile");
}
