import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Markdown } from "@/components/Markdown";
import { Picture } from "@/components/Picture";
import { SiteLink } from "@/components/SiteLink";
import { Sky } from "@/components/Sky";
import { projectWriteups } from "@/data/project-writeups";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

// Unknown slugs return a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? pageMetadata(project.title, project.summary) : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[index + 1];
  const { image, imageLight, alt, sky } = project;

  return (
    <main className="col pt-10">
      <h1>{project.title}</h1>
      <p className="mt-3">{project.summary}</p>
      <p className="facts mt-2">
        {[project.date, project.status, project.stack].filter(Boolean).map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </p>
      {project.links.length > 0 && (
        <p className="doors mt-2">
          {project.links.map(({ label, href }) => (
            <SiteLink key={href} href={href}>
              {label}
            </SiteLink>
          ))}
        </p>
      )}

      {sky && (
        <>
          <Sky skies={[sky]} />
          <ViewTransition name={`shot-${slug}`} share="shot" default="none">
            <div className="window mt-9">
              <Picture src={image} srcLight={imageLight} alt={alt} fetchPriority="high" />
            </div>
          </ViewTransition>
        </>
      )}

      <article className="mt-9">
        <Markdown>{projectWriteups[slug]}</Markdown>
      </article>

      <p className="mt-14">
        {next ? (
          <>
            Next: <Link href={`/projects/${next.slug}`}>{next.title}</Link>
          </>
        ) : (
          <Link href="/projects">All projects</Link>
        )}
      </p>
    </main>
  );
}
