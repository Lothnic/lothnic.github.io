import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown, slugify } from "@/components/Markdown";
import { posts } from "@/data/posts";
import { readableDate } from "@/lib/date";
import { pageMetadata } from "@/lib/metadata";
import { curly } from "@/lib/quotes";

type Props = { params: Promise<{ slug: string }> };
type TocEntry = { level: number; text: string; id: string };

function extractToc(content: string): TocEntry[] {
  return content
    .split("\n")
    .map((line) => {
      const m = line.match(/^(#{2,3})\s+(.+)$/);
      if (!m) return null;
      const level = m[1].length;
      // Strip inline markdown formatting from the heading text for display.
      const text = m[2].replace(/[*`_[\]]/g, "").trim();
      return { level, text, id: slugify(text) };
    })
    .filter((e): e is TocEntry => e !== null);
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return pageMetadata(post.title, post.excerpt);
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const toc = extractToc(post.content);

  return (
    <main className="col pt-10">
      <article>
        <h1>{post.title}</h1>
        <p className="facts mt-2">
          <time dateTime={post.date}>{readableDate(post.date)}</time>
          <span>{post.category}</span>
        </p>

        {/* Optional picture from the post's `image:` field */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {post.image && <img src={post.image} alt="" className="mt-6 w-full rounded-md" />}

        {toc.length > 1 && (
          <details className="mt-6">
            <summary>Contents</summary>
            <nav aria-label="Contents">
              <ul className="mt-2 grid gap-1">
                {toc.map(({ id, level, text }) => (
                  <li key={id} className={level === 3 ? "pl-10" : "pl-5"}>
                    <a href={`#${id}`}>{curly(text)}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        )}

        <div className="mt-8">
          <Markdown>{post.content}</Markdown>
        </div>
      </article>

      <p className="mt-14">
        <Link href="/blog">All writing</Link>
      </p>
    </main>
  );
}
