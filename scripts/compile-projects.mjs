import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");
const DATA_DIR = path.join(process.cwd(), "src", "data");
const REQUIRED = ["title", "order", "summary", "date", "status"];

/**
 * The sky above a picture, as a tiny image: the top edge of the picture turned
 * upside down like a reflection, so the two meet where the picture starts.
 * Only colour counts. By day it is as light as it can be, and black fades to
 * white. By night white and grey fade to black. Anything else would be fog.
 */
async function skyFrom(image, byDay) {
  const file = path.join(process.cwd(), "public", image);
  const { width, height } = await sharp(file).metadata();
  const { data, info } = await sharp(file)
    .extract({ left: 0, top: 0, width, height: Math.round(height * 0.15) })
    .resize(12, 4, { fit: "fill" })
    .flip()
    .removeAlpha()
    .blur(1.4)
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 3) {
    const most = Math.max(data[i], data[i + 1], data[i + 2], 1);
    const least = Math.min(data[i], data[i + 1], data[i + 2]);
    const hue = Math.min(1, byDay ? most / 160 : (2 * (most - least)) / most);
    for (let c = i; c < i + 3; c++) data[c] = Math.round(byDay ? 255 * (1 - hue + (hue * data[c]) / most) : hue * data[c]);
  }

  const webp = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 90 }).toBuffer();
  return `data:image/webp;base64,${webp.toString("base64")}`;
}

const projects = [];
const writeups = {};

for (const filename of fs.readdirSync(PROJECTS_DIR).filter((f) => f.endsWith(".md"))) {
  const { data, content } = matter(fs.readFileSync(path.join(PROJECTS_DIR, filename), "utf-8"));

  const missing = REQUIRED.filter((key) => data[key] === undefined || data[key] === null || data[key] === "");
  if (missing.length > 0) throw new Error(`content/projects/${filename} is missing: ${missing.join(", ")}`);

  if (data.featured === true && !(data.short && data.image)) throw new Error(`content/projects/${filename} is featured, so it needs a \`short\` line and an \`image\` for the home page`);

  if (data.image && !data.alt) throw new Error(`content/projects/${filename} has an \`image\`, so it needs an \`alt\` line that says what the picture shows`);

  const slug = data.slug || filename.replace(/\.md$/, "");
  if (slug in writeups) throw new Error(`Two projects use the slug "${slug}"`);

  projects.push({
    slug,
    title: String(data.title),
    order: Number(data.order),
    featured: data.featured === true,
    // A few words for the home page list. Only featured projects need it.
    short: data.short || "",
    summary: String(data.summary),
    date: String(data.date),
    status: String(data.status),
    stack: data.stack || "",
    image: data.image || "",
    // Shown in the light theme instead of `image`, when the project has one.
    imageLight: data.imageLight || "",
    alt: data.alt || "",
    // The light above the page, in both themes.
    sky: data.image ? { night: await skyFrom(data.image, false), day: await skyFrom(data.imageLight || data.image, true) } : null,
    // `links:` is a list of `- Label: https://...` entries. The first is the main link.
    links: (data.links || []).map((entry) => {
      const [label, href] = Object.entries(entry)[0];
      return { label, href: String(href) };
    }),
  });
  writeups[slug] = content.trim();
}

projects.sort((a, b) => a.order - b.order);

const header = `// Auto-generated file. Do not edit directly.
// Compiled from content/projects/*.md by scripts/compile-projects.mjs
`;

fs.writeFileSync(
  path.join(DATA_DIR, "projects.ts"),
  `${header}
export interface ProjectLink {
  label: string;
  href: string;
}

export type SkyColours = { night: string; day: string };

export interface Project {
  slug: string;
  title: string;
  order: number;
  featured: boolean;
  short: string;
  summary: string;
  date: string;
  status: string;
  stack: string;
  image: string;
  imageLight: string;
  alt: string;
  sky: SkyColours | null;
  links: ProjectLink[];
}

export const projects: Project[] = ${JSON.stringify(projects, null, 2)};
`,
);

// Kept apart from projects.ts so the landing page doesn't ship every write-up to the browser.
fs.writeFileSync(
  path.join(DATA_DIR, "project-writeups.ts"),
  `${header}
export const projectWriteups: Record<string, string> = ${JSON.stringify(writeups, null, 2)};
`,
);

console.log(`Successfully compiled ${projects.length} project(s)`);
