import { type NextRequest, NextResponse } from "next/server";

/*
 * Trailing-slash normalization. next.config's redirects (the 301 map of the old
 * WordPress URLs) run before this, so old URLs get exactly one hop; any other
 * "/path/" goes to "/path" with a single 308. Files and internals are skipped.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.length > 1 && pathname.endsWith("/") && !pathname.startsWith("/_next") && !pathname.startsWith("/api")) {
    /* Built by hand: NextURL keeps the trailing slash it was parsed with. */
    const url = new URL(pathname.replace(/\/+$/, "") + request.nextUrl.search, request.url);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

/* Broad matcher, filtered in code (the negative-lookahead form only matched "/" in this Next version, per the VEA notes). */
export const config = { matcher: ["/:path*"] };
