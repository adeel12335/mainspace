import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { markdownFor } from "@/lib/agent-markdown";

const LINK = '<https://mainspaceadvisory.com/llms.txt>; rel="describedby"';

export function middleware(request: NextRequest) {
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
