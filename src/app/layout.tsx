import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "../site";
import "./globals.css";

const title = "Opal Zvieli | Data Science & Engineering Portfolio";
const description = "Opal Zvieli is a Data Science and Engineering student at the Technion. Explore her academic work in AI, data analytics, data engineering, and product design.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s | Opal Zvieli" },
  description,
  alternates: { canonical: siteUrl.href },
  openGraph: { title, description, type: "website", siteName: "Opal Zvieli", url: siteUrl },
  twitter: { card: "summary" },
};

const navigation = [
  { label: "Projects", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="portfolio" id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header shell">
          <Link className="wordmark" href="/" aria-label="Opal Zvieli home">opal<span>.</span></Link>
          <nav aria-label="Main navigation">
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer shell">
          <span>© Opal Zvieli</span>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
