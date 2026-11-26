import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  console.log(req)
  // const token = req.cookies.get("authToken");
  const isPrivate = req.nextUrl.pathname.startsWith("/private");
  // const isPrivate = true, token = 'dsdfd';
  const token = 'fdfd';
  debugger;
  if (isPrivate && !token) {
    return NextResponse.redirect(new URL("/public", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/private/:path*"],
};
