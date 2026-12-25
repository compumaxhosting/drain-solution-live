import { NextResponse, type NextRequest } from "next/server";

const canonicalOrigin = "https://www.drainsolutionplus.com";

export function proxy(request: NextRequest) {
  if (!request.nextUrl.search) {
    return NextResponse.next();
  }

  const canonicalUrl = new URL(request.nextUrl.pathname, canonicalOrigin);
  return NextResponse.redirect(canonicalUrl, 308);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
