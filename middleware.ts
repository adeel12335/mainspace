import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { markdownFor } from "@/lib/agent-markdown";

const LINK = '<https://mainspaceadvisory.com/llms.txt>; rel="describedby"';

export function middleware(request: NextRequest) {
  // One address for the site: www.mainspaceadvisory.com answers with a
  // permanent redirect to mainspaceadvisory.com, path and query kept. The
  // Host header is read, not nextUrl, because the app sits behind Hostinger's
  // proxy and nextUrl carries the internal address.
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "")
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (host.startsWith("www.")) {
    const target = `https://${host.slice(4)}${request.nextUrl.pathname}${request.nextUrl.search}`;
    return NextResponse.redirect(target, 301);
  }

  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept") ?? "";
  if (request.method === "GET" && accept.toLowerCase().includes("text/markdown")) {
    return new NextResponse(markdownFor(request.nextUrl.pathname), {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Link: LINK,
        Vary: "Accept",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("Link", LINK);
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|favicon.ico|.*\\..*).*)"],
};
