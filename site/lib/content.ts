import postsJson from "@/content/posts.json";
import projectsJson from "@/content/projects.json";
import { area } from "@/lib/format";
import type { CategoryId } from "@/lib/site";

export type Img = { src: string; width: number; height: number; blur: string; alt: string; kind: string; flags: string[] };
export type ProjectData = {
  areaBuilt?: number | string;
  areaGross?: number | string;
  plot?: number | string;
  floors?: string;
  structure?: string;
  units?: number | string;
  status?: string;
  systems?: string[];
};
export type Project = {
  slug: string;
  oldSlug: string;
  oldUrl: string;
  title: string;
  category: CategoryId;
  location: string;
  country: "RO" | "DE" | "IS";
  featuredRank: number;
  data: ProjectData;
  issue: string | null;
  subtitle: string | null;
  body: string | null;
  cover: Img | null;
  renders: Img[];
  drawings: Img[];
};
export type Post = { slug: string; oldSlug: string; title: string; oldTitle: string; excerpt: string; date: string | null; modified: string | null; body: string };

export const projects = projectsJson as unknown as Project[];
export const posts = postsJson as unknown as Post[];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const featured = projects.filter((p) => p.featuredRank >= 0).sort((a, b) => a.featuredRank - b.featuredRank);

export { area };

/** The title-block rows we really have for a project (never invent the rest). */
export function projectFacts(p: Project) {
  const d = p.data;
  const rows: { k: string; v: string }[] = [];
  rows.push({ k: "Locație", v: p.location });
  if (d.areaGross !== undefined) rows.push({ k: "Suprafață desfășurată", v: area(d.areaGross)! });
  else if (d.areaBuilt !== undefined) rows.push({ k: "Suprafață construită", v: area(d.areaBuilt)! });
  if (d.floors) rows.push({ k: "Regim de înălțime", v: d.floors });
  if (d.structure) rows.push({ k: "Structură", v: d.structure });
  if (d.units !== undefined) rows.push({ k: "Apartamente", v: String(d.units) });
  if (d.status) rows.push({ k: "Status", v: d.status });
  return rows;
}

export function adjacentProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
