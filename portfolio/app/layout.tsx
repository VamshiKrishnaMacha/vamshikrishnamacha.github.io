import type { Metadata } from "next";
import { links, siteUrl } from "@/data/exhibition";
import { appearanceInit } from "@/data/appearance";
import { AppearanceProvider } from "@/components/exhibition/Appearance";
import "./globals.css";
import "./exhibition.css";
import "./story.css";
import "./editorial.css";
import "./appearance.css";

const title = "Vamshi Krishna Macha | Applied AI & Intelligent Systems Engineer";
const description = "Explore Vamshi Krishna Macha’s work in responsible AI, LLM quality assurance, agentic benchmarks, computer vision, and document intelligence.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Vamshi Krishna Macha" },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/mark.svg" },
  openGraph: { type: "website", url: "/", title, description, images: [{ url: "/images/profile.png", width: 800, height: 800, alt: "Vamshi Krishna Macha" }] },
  twitter: { card: "summary", title, description, images: ["/images/profile.png"] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vamshi Krishna Macha",
  jobTitle: "Applied AI & Intelligent Systems Engineer",
  url: siteUrl,
  image: siteUrl + "/images/profile.png",
  sameAs: [links.linkedin, links.github, links.devfest],
  knowsAbout: ["Responsible AI", "LLM evaluation", "Agentic benchmarking", "Computer vision", "Retrieval-augmented generation"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: appearanceInit }} />
  </head><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
    <AppearanceProvider>{children}</AppearanceProvider>
  </body></html>;
}
