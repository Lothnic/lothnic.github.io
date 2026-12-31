import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="col pt-10">
      <h1>This page slipped out of context.</h1>
      <p className="mt-3">There is nothing at this address. It may have moved while the site was being rebuilt.</p>
      <p className="mt-3">
        <Link href="/">Go to the home page</Link>
      </p>
    </main>
  );
}
