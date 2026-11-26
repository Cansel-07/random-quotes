import { auth0 } from "./lib/auth0";

// Next.js 16 replaces middleware.ts with proxy.ts.
// auth0.middleware mounts the /auth/* routes and keeps the session cookie fresh.
export async function proxy(request: Request) {
  return await auth0.middleware(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
