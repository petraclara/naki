import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { PortfolioViewTracker } from "@/components/analytics/TrackView";
import { ProjectDetail } from "@/components/portfolio/ProjectDetail";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { routes } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

type WorkProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata({
      title: "Project not found",
      description: "This NAKI project could not be found.",
      path: `${routes.work}/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `${routes.work}/${project.slug}`,
  });
}

export default async function WorkProjectPage({ params }: WorkProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <PortfolioViewTracker projectSlug={project.slug} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: routes.home },
          { name: "Our Work", path: routes.work },
          { name: project.title, path: `${routes.work}/${project.slug}` },
        ]}
      />
      <ProjectDetail project={project} />
    </main>
  );
}
