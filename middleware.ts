import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

/**
 * Locale-prefixed routing: / -> /en, /projects/belegpilot -> /en/projects/belegpilot.
 * Supported locales: en (default), de, ur, ar, it, zh.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1] ?? "";
  if (isLocale(firstSegment)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API, and any file with an extension (sitemap.xml,
  // robots.txt, icon.svg, screenshots, etc.)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
