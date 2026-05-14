import { prisma } from "@/lib/prisma";
import {
  profile as defaultProfile,
  technicalSkills as defaultSkills,
  experience as defaultExperience,
  achievements as defaultAchievements,
  projects as defaultProjects,
  education as defaultEducation,
} from "@/lib/data";

export type Skill = { name: string; level: number };
export type Experience = { role: string; org: string; period: string };
export type Achievement = { title: string; event?: string; date?: string; detail?: string };
export type Education = { degree: string; school: string; year: string };

export type PublicProfile = {
  name: string;
  role: string;
  company: string;
  email: string;
  location: string;
  bio: string;
  avatarUrl: string | null;
  github: string;
  linkedin: string | null;
  twitter: string | null;
  website: string | null;
  skills: Skill[];
  experience: Experience[];
  achievements: Achievement[];
  education: Education;
};

function arr<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v as T[]) : [];
}

const FALLBACK_PROFILE: PublicProfile = {
  name: defaultProfile.name,
  role: defaultProfile.role,
  company: defaultProfile.company,
  email: defaultProfile.email,
  location: defaultProfile.location,
  bio: defaultProfile.bio,
  avatarUrl: null,
  github: defaultProfile.github,
  linkedin: null,
  twitter: null,
  website: null,
  skills: defaultSkills as unknown as Skill[],
  experience: defaultExperience as unknown as Experience[],
  achievements: defaultAchievements as unknown as Achievement[],
  education: defaultEducation as Education,
};

export async function getProfile(): Promise<PublicProfile> {
  type Row = Awaited<ReturnType<typeof prisma.profile.findUnique>>;
  let p: Row = null;
  try {
    p = await prisma.profile.findUnique({ where: { id: "singleton" } });
  } catch {
    return FALLBACK_PROFILE;
  }
  if (!p) {
    return {
      name: defaultProfile.name,
      role: defaultProfile.role,
      company: defaultProfile.company,
      email: defaultProfile.email,
      location: defaultProfile.location,
      bio: defaultProfile.bio,
      avatarUrl: null,
      github: defaultProfile.github,
      linkedin: null,
      twitter: null,
      website: null,
      skills: defaultSkills as unknown as Skill[],
      experience: defaultExperience as unknown as Experience[],
      achievements: defaultAchievements as unknown as Achievement[],
      education: defaultEducation as Education,
    };
  }
  return {
    name: p.name,
    role: p.role,
    company: p.company ?? defaultProfile.company,
    email: p.email,
    location: p.location ?? defaultProfile.location,
    bio: p.bio,
    avatarUrl: p.avatarUrl,
    github: p.github ?? defaultProfile.github,
    linkedin: p.linkedin,
    twitter: p.twitter,
    website: p.website,
    skills: arr<Skill>(p.skills),
    experience: arr<Experience>(p.experience),
    achievements: arr<Achievement>(p.achievements),
    education: (p.education as Education) ?? (defaultEducation as Education),
  };
}

export async function getProjects() {
  type Row = Awaited<ReturnType<typeof prisma.project.findMany>>[number];
  let rows: Row[] = [];
  try {
    rows = await prisma.project.findMany({
      orderBy: [{ order: "asc" }, { updatedAt: "desc" }],
    });
  } catch {
    rows = [];
  }
  if (rows.length === 0) {
    return defaultProjects.map((p, i) => ({
      id: `default-${i}`,
      title: p.title,
      slug: p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      summary: p.summary,
      period: p.period,
      tech: [...p.tech],
      highlights: [...p.highlights],
      link: p.link ?? null,
      coverUrl: null as string | null,
      featured: false,
    }));
  }
  return rows.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    summary: p.summary,
    period: p.period ?? "",
    tech: p.tech,
    highlights: p.highlights,
    link: p.link,
    coverUrl: p.coverUrl,
    featured: p.featured,
  }));
}

export async function getPosts(type?: "BLOG" | "ARTICLE" | "THOUGHT", limit?: number) {
  try {
    return await prisma.post.findMany({
      where: { published: true, ...(type ? { type } : {}) },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: limit,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        coverUrl: true,
        tags: true,
        type: true,
        publishedAt: true,
      },
    });
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    return await prisma.post.findFirst({ where: { slug, published: true } });
  } catch {
    return null;
  }
}
