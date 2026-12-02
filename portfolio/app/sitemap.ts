import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/data/exhibition";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl + "/" }, ...projects.map(({ slug }) => ({ url: siteUrl + "/projects/" + slug + "/" }))];
}
