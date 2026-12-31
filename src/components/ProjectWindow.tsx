"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, ViewTransition } from "react";
import type { Project, SkyColours } from "@/data/projects";
import { Picture } from "./Picture";
import { Sky } from "./Sky";

export type Featured = Pick<Project, "slug" | "title" | "short" | "image" | "imageLight"> & { sky: SkyColours };

// A name counts as pointed at once the pointer rests on it, or stays on it this long.
// That way you can cross other names on the way to one without changing the picture.
const REST = 80; // ms
const STAY = 260; // ms

// Kept outside the component so that going back shows the project you came from.
let remembered: string | null = null;

/**
 * One picture, a row of names. Pointing at a name (or tabbing to it) shows
 * that project; clicking opens its write-up. On touch the first tap shows it and
 * the second opens it, as does tapping the picture.
 */
export function ProjectWindow({ projects, start }: { projects: Featured[]; start: string }) {
  const [at, setAt] = useState(() => Math.max(0, projects.findIndex(({ slug }) => slug === (remembered ?? start))));
  const [last, setLast] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const touch = useRef(false);
  const timer = useRef(0);
  const entered = useRef(0);
  const current = projects[at];
  const skies = useMemo(() => projects.map(({ sky }) => sky), [projects]);

  // The first picture loads with the page. The others wait until it has finished.
  useEffect(() => {
    const load = () => setReady(true);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  useEffect(() => {
    remembered = current.slug;
  }, [current.slug]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = (index: number) => {
    window.clearTimeout(timer.current);
    if (index === at) return;
    setLast(at);
    setAt(index);
  };

  const consider = (index: number, now: number) => {
    window.clearTimeout(timer.current);
    const left = entered.current + STAY - now;
    timer.current = window.setTimeout(() => show(index), Math.max(0, Math.min(REST, left)));
  };

  return (
    <section aria-labelledby="projects-title" className="mt-9">
      <h2 id="projects-title" className="sr-only">
        Projects
      </h2>

      <Sky skies={skies} at={at} />
      <ViewTransition name={`shot-${current.slug}`} share="shot" default="none">
        <Link
          href={`/projects/${current.slug}`}
          className="window"
          data-still={last === null ? "" : undefined}
          tabIndex={-1}
          aria-hidden="true"
          onAnimationEnd={() => setLast(null)}
        >
          {projects.map(({ slug, image, imageLight }, index) =>
            index === at || index === last || ready ? (
              <Picture
                key={slug}
                src={image}
                srcLight={imageLight}
                alt=""
                fetchPriority={index === at ? "high" : "low"}
                data-state={index === at ? "on" : index === last ? "last" : "off"}
              />
            ) : null,
          )}
        </Link>
      </ViewTransition>

      <div className="picks">
        <ul>
          {projects.map(({ slug, title }, index) => (
            <li key={slug}>
              <Link
                href={`/projects/${slug}`}
                aria-current={index === at ? "true" : undefined}
                onPointerDown={(event) => {
                  touch.current = event.pointerType === "touch";
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  entered.current = event.timeStamp;
                  consider(index, event.timeStamp);
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && index !== at) consider(index, event.timeStamp);
                }}
                onPointerLeave={() => window.clearTimeout(timer.current)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) show(index);
                }}
                onClick={(event) => {
                  if (touch.current && index !== at) event.preventDefault();
                  show(index);
                }}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <p aria-live="polite">{current.short}</p>
      </div>
    </section>
  );
}
