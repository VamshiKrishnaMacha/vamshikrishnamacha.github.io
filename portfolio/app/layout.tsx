import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Vamshi Krishna Macha — AI Engineer & Architect",
  description:
    "AI Engineer specializing in Agentic AI, RAG Orchestration, Multimodal Intelligence, LLMOps, and Computer Vision. Oracle OCI Architect · WorldQuant MScFE Fellow · NSO Gold Medalist.",
  keywords: [
    "AI Engineer",
    "Agentic AI",
    "RAG",
    "LLMOps",
    "MLOps",
    "Computer Vision",
    "LangChain",
    "Generative AI",
    "Vamshi Krishna Macha",
    "Oracle OCI",
    "Multi-Agent Systems",
  ],
  authors: [{ name: "Vamshi Krishna Macha" }],
  creator: "Vamshi Krishna Macha",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vamshikrishnamacha.github.io",
    title: "Vamshi Krishna Macha — AI Engineer & Architect",
    description:
      "Building hyperscale intelligent systems: Agentic AI, RAG pipelines, Computer Vision, and LLMOps.",
    siteName: "Vamshi Krishna Macha Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vamshi Krishna Macha — AI Engineer & Architect",
    description:
      "Building hyperscale intelligent systems: Agentic AI, RAG pipelines, Computer Vision, and LLMOps.",
    creator: "@vamshikrishnamacha",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://vamshikrishnamacha.github.io" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased bg-black text-[#F5F5F7]`}>
        {children}
      </body>
    </html>
  );
}
