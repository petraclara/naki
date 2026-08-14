import Link from "next/link";
import type { Project } from "@/data/projects";
import { routes } from "@/config/site";
import { Badge } from "@/components/ui/Badge";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const href = `${routes.work}/${project.slug}`;

  return (
    <article className="flex flex-col border border-border bg-card p-6 transition-colors hover:border-naki-green/30 sm:p-7">
      <Badge tone="neutral">{project.conceptLabel}</Badge>
      <h2 className="mt-4 font-display text-2xl text-balance">
        <Link
          href={href}
          className="transition-colors hover:text-naki-green-muted"
        >
          {project.title}
        </Link>
      </h2>
      <p className="mt-3 text-sm text-muted text-pretty">{project.summary}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            Before
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
            {project.transformation.before.slice(0, 3).map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            After
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-foreground/85">
            {project.transformation.after.slice(0, 3).map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-5 text-sm font-medium text-naki-green-dark">
        Services: {project.services.join(" + ")}
      </p>

      <div className="mt-6">
        <Link
          href={href}
          className="text-sm font-semibold text-naki-green underline-offset-2 hover:underline"
        >
          View project
        </Link>
      </div>
    </article>
  );
}
