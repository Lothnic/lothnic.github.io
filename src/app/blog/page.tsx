import Link from "next/link";
import { posts } from "@/data/posts";
import { readableDate } from "@/lib/date";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Writing",
  "Writing about language models, CUDA, and systems engineering.",
);

export default function WritingPage() {
  return (
    <main className="col pt-10">
      <h1>Writing</h1>
      <ul className="entries mt-7">
        {posts.map(({ slug, title, date, excerpt }) => (
          <li key={slug}>
            <h2>
              <Link href={`/blog/${slug}`}>{title}</Link>
            </h2>
            <p>{excerpt}</p>
            <p className="facts">
              <time dateTime={date}>{readableDate(date)}</time>
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
