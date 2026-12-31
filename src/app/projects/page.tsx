import Link from "next/link";
import { SiteLink } from "@/components/SiteLink";
import { projects, type Project } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Projects",
  "Machine learning, developer tools and web apps by Mayank Joshi, with write-ups and links.",
);

function Entries({ items, heading: Heading }: { items: Project[]; heading: "h2" | "h3" }) {
  return (
    <ul className="entries mt-7">
      {items.map(({ slug, title, summary, date, status, links }) => (
        <li key={slug}>
          <Heading>
            <Link href={`/projects/${slug}`}>{title}</Link>
          </Heading>
          <p>{summary}</p>
          <p className="facts">
            <span>{date}</span>
            <span>{status}</span>
            {links[0] && <SiteLink href={links[0].href}>{links[0].label}</SiteLink>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectsPage() {
  return (
    <main className="col pt-10">
      <h1>Projects</h1>
      <Entries heading="h2" items={projects.filter((project) => project.featured)} />
      <h2 className="mt-16 text-[1.5rem]">More</h2>
      <Entries heading="h3" items={projects.filter((project) => !project.featured)} />
    </main>
  );
}
