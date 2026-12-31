import { NextResponse } from "next/server";
import { SESSION_COOKIE, readSession } from "@/lib/session";

const OPEN_ADMIN_PAGES = ["/admin/login", "/admin/logout"];

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (process.env.MAINTENANCE_MODE === "true" && !pathname.startsWith("/maintenance")) {
    return NextResponse.redirect(new URL("/maintenance", request.url));
  }

  // This only decides which page to show. The data itself is guarded in each API route by withAdmin.
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  if (isAdminPage && !OPEN_ADMIN_PAGES.includes(pathname)) {
    if (!(await readSession(request.cookies.get(SESSION_COOKIE)?.value))) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

// Every route, because maintenance mode covers the whole site.
export const config = { matcher: ["/:path*"] };
