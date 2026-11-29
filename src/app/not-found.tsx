import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="section shell missing-page">
      <h1>Page not found</h1>
      <p>Browse the project collection to find what you were looking for.</p>
      <Link className="button" href="/#work">Browse projects</Link>
    </section>
  );
}
