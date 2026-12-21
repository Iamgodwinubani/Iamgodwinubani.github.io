import Image from "next/image";
import type { Project } from "@/content/projects";

type ProjectVisualProps = {
  project: Project;
  /** Pass an aspect class to use a fixed frame; otherwise natural proportions. */
  className?: string;
  priority?: boolean;
};

/** Screenshot of the project's website in a thin frame. */
export function ProjectVisual({ project, className = "", priority }: ProjectVisualProps) {
  const shot = project.screenshot;
  return (
    <div className={`relative w-full overflow-hidden border border-line bg-bg-2 ${className}`}>
      {shot ? (
        <Image
          src={shot.src}
          alt={`${project.name} website`}
          width={shot.width}
          height={shot.height}
          priority={priority}
          className="block h-full w-full object-cover object-top"
        />
      ) : (
        <p className="flex h-full min-h-48 items-center justify-center text-2xl font-semibold" style={{ color: project.color }}>
          {project.name}
        </p>
      )}
    </div>
  );
}
