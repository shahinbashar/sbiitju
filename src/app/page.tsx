import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { PostsTeaser } from "@/components/PostsTeaser";
import { GithubActivity } from "@/components/GithubActivity";
import { Contact } from "@/components/Contact";
import { getProfile, getProjects, getPosts } from "@/lib/content";
import { getGithubActivity } from "@/lib/github";

export const revalidate = 60;

export default async function Home() {
  const [profile, projects, posts, ghEvents] = await Promise.all([
    getProfile(),
    getProjects(),
    getPosts(undefined, 4),
    getGithubActivity(8),
  ]);

  return (
    <>
      <Nav />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills technicalSkills={profile.skills} />
        <Experience experience={profile.experience} />
        <Projects projects={projects} />
        <PostsTeaser posts={posts} />
        <GithubActivity
          events={ghEvents}
          username={process.env.GITHUB_USERNAME ?? "sbiitju"}
        />
        <Achievements achievements={profile.achievements} />
        <Contact profile={profile} />
      </main>
    </>
  );
}
