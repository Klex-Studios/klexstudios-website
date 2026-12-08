import { NextRequest, NextResponse } from "next/server";
import { isLocale } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(?:_next|api|opengraph-image)(?:\/|$)/.test(pathname) || /\.[^/]+$/.test(pathname)) {
    return NextResponse.next();
  }

  const preferred = request.headers.get("accept-language")?.toLowerCase().startsWith("de") ? "de" : "en";
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/" + preferred, request.url));
  }

  const first = pathname.split("/")[1];
  if (!isLocale(first) && !["impressum", "privacy"].includes(first)) {
    const url = request.nextUrl.clone();
    url.pathname = "/" + preferred + "/__missing" + pathname;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|opengraph-image.png).*)"],
};
