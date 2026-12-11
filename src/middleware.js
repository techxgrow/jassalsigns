import { NextResponse } from "next/server";

const EXCLUDED_LOWER = new Set([
  "/citypage/surrey",
  "/citypage/cloverdale",
  "/citypage/abbotsford",
]);

export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/citypage/")) {
    const lower = pathname.toLowerCase();
    if (lower === "/citypage/edmonton") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url, 308);
    }
    if (pathname !== lower && !EXCLUDED_LOWER.has(lower)) {
      const url = request.nextUrl.clone();
      url.pathname = lower;
      return NextResponse.redirect(url, 308);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/citypage/:path*"],
};
