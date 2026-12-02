import type { NextConfig } from "next";
import redirects from "./content/redirects.json";

/*
 * Every old WordPress URL answers with a single 301 to its new home
 * (content/redirects.json, generated from the scrape). Sources match with or
 * without the trailing slash. Old category URLs carry the filter as a query.
 */
const toRule = ({ from, to }: { from: string; to: string }) => {
  const base = from.replace(/\/$/, "");
  const [pathname, query] = to.split("?");
  /* /servicii/ → /servicii must not also match /servicii itself (loop). */
  const same = base === pathname;
  return {
    source: same ? `${encodeURI(base)}/` : `${encodeURI(base)}{/}?`,
    destination: query ? `${pathname}?${query}` : pathname,
    permanent: true,
    statusCode: 301 as const,
  };
};

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560],
    qualities: [70, 75, 82],
  },
  poweredByHeader: false,
  /* Old URLs end in "/": let our 301s answer them in one hop; proxy.ts normalizes the rest. */
  skipTrailingSlashRedirect: true,
  async redirects() {
    const rules = redirects.map(toRule).map(({ permanent: _p, ...r }) => r);
    /* The WordPress demo page has a diacritic in its slug. */
    rules.push({ source: "/pagin%C4%83-exemplu{/}?", destination: "/", statusCode: 301 });
    return rules;
  },
};

export default nextConfig;
