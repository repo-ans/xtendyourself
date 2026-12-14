import crypto from "node:crypto";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Gates the blog preview route before any page rendering happens. Doing the
// token check here (rather than only inside the page) guarantees a real
// HTTP 404 — Cache Components' Partial Prerendering can otherwise keep an
// already-sent 200 status for a dynamically streamed notFound() deep inside
// a page render. The page still re-checks the token itself as a backstop.
function tokenMatches(received: string | null, expected: string): boolean {
  const a = Buffer.from(received ?? "");
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function proxy(request: NextRequest) {
  const expectedToken = process.env.BLOG_PREVIEW_TOKEN;
  const token = request.nextUrl.searchParams.get("token");

  if (!expectedToken || !tokenMatches(token, expectedToken)) {
    return new NextResponse("Not Found", { status: 404, headers: { "content-type": "text/plain" } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/about/beauty-blog/preview/:id",
};
