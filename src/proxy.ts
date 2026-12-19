import { NextResponse, type NextRequest } from "next/server";
import { templateBySlug } from "@/data/templates";
import { categoryBySlug } from "@/data/categories";
import type { CategorySlug } from "@/types/template";

/**
 * Cache Components stream a 200 shell before `notFound()` can run inside the
 * page, so unknown template / category slugs are rejected here first to return
 * a real 404 status.
 */
export function proxy(request: NextRequest) {
  const [, section, slug, extra] = request.nextUrl.pathname.split("/");
  const valid =
    !extra &&
    ((section === "templates" && templateBySlug.has(slug)) ||
      (section === "categories" && categoryBySlug.has(slug as CategorySlug)));
  if (!valid) {
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: ["/templates/:path+", "/categories/:path+"],
};
