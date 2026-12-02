import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { posts, projects } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, site.url).toString();
  const pages = ["/", "/despre", "/servicii", "/proiecte", "/sustenabilitate", "/preturi", "/ghid-autorizare", "/jurnal", "/contact", "/confidentialitate", "/cookies", "/termeni"];
  return [
    ...pages.map((p) => ({ url: u(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: u(`/servicii/${s.slug}`), changeFrequency: "yearly" as const, priority: 0.6 })),
    ...projects.map((p) => ({ url: u(`/proiecte/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.6, images: p.cover ? [u(p.cover.src)] : undefined })),
    ...posts.map((p) => ({ url: u(`/jurnal/${p.slug}`), lastModified: p.modified ?? undefined, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
