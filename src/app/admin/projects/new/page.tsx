import { ProjectForm } from "@/components/admin/ProjectForm";
import { createProject } from "../actions";

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-white">New project</h1>
      <ProjectForm action={createProject} />
    </div>
  );
}
