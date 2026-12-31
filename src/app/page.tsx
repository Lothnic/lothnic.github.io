import { ProjectWindow, type Featured } from "@/components/ProjectWindow";
import { SiteLink } from "@/components/SiteLink";
import { projects } from "@/data/projects";

export default function Home() {
  const featured = projects.flatMap<Featured>(({ featured, slug, title, short, image, imageLight, sky }) =>
    featured && sky ? [{ slug, title, short, image, imageLight, sky }] : [],
  );

  return (
    <main className="col pt-10">
      <h1 className="sr-only">Mayank Joshi</h1>
      <p>
        I’m <span className="name">Mayank Joshi</span>, a systems and machine learning engineer. I’m a research intern at{" "}
        <SiteLink href="https://www.iitrpr.ac.in/">IIT&nbsp;Ropar</SiteLink>, working on aligning language models and on
        translation for languages with little data. I also study at{" "}
        <SiteLink href="https://iiitu.ac.in/">IIIT&nbsp;Una</SiteLink>.
      </p>

      <ProjectWindow projects={featured} start="density" />
    </main>
  );
}
