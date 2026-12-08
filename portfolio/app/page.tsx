import type { Metadata } from "next";
import Script from "next/script";
import { brandMarkup } from "@/data/brand";
import "./brand.css";
export const metadata: Metadata = { title: { absolute: "Vamshi Krishna Macha | Applied AI & Intelligent Systems" }, description: "Explore applied AI, agentic systems, computer vision, model evaluation, financial engineering, research and project collaboration with Vamshi Krishna Macha." };
export default function Page() { return <><div className="v-brand" data-appearance="dark" dangerouslySetInnerHTML={{ __html: brandMarkup }} /><Script src="/brand.js" strategy="afterInteractive" /></>; }
