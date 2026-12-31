import type { ReactNode } from "react";
import { Roboto_Mono } from "next/font/google";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { common } from "lowlight";
import cpp from "highlight.js/lib/languages/cpp";
import "katex/dist/katex.min.css";
import { curlyQuotes } from "@/lib/quotes";
import { SiteLink } from "./SiteLink";

// "cuda" is not in highlight.js's default common subset — map it to the C++ grammar.
// Merge it with the common set: passing only { cuda: cpp } would REPLACE all
// common languages (python, bash, c, ...) instead of extending them.
const highlightLanguages = { ...common, cuda: cpp };

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props?: { children?: ReactNode } }).props?.children);
  }
  return "";
}

const code = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  preload: false, // most write-ups have no code
});

// Everything else is styled by `.prose` in globals.css.
const markdownComponents = {
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h3: ({ children }: { children?: ReactNode }) => <h3 id={slugify(textOf(children))}>{children}</h3>,
  a: ({ href = "", children }: { href?: string; children?: ReactNode }) =>
    href.startsWith("#") ? <a href={href}>{children}</a> : <SiteLink href={href}>{children}</SiteLink>,
  img: ({ src, alt }: { src?: string | Blob; alt?: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />
  ),
  pre: ({ children }: { children?: ReactNode }) => (
    <pre tabIndex={0}>
      {children}
    </pre>
  ),
  table: ({ children }: { children?: ReactNode }) => (
    <div className="table-scroll" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
};

export function Markdown({ children }: { children: string }) {
  return (
    <div className={`prose ${code.variable}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, curlyQuotes, rehypeKatex, [rehypeHighlight, { languages: highlightLanguages }]]}
        components={markdownComponents}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
