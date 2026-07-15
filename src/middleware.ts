import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE_NAME } from "@/lib/constants";
import { verifyTokenEdge } from "@/lib/auth-edge";

// Define the routes that require authentication
const PROTECTED_PATHS = ["/spots/add", "/spots/manage"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Check if the current route is in the protected list
  const isProtected = PROTECTED_PATHS.some((path) => pathname.startsWith(path));
  
  // If the route is not protected, allow the request to proceed
  if (!isProtected) {
    return NextResponse.next();
  }

  // Retrieve the authentication token from cookies
  const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;

  // Debugging log to verify token presence in Vercel logs
  console.log(`Middleware Check [${pathname}] -> Token found: ${!!token}`);

  // Validate the token using the edge-compatible verification function
  const payload = token ? await verifyTokenEdge(token) : null;

  // If no valid payload/token, redirect to the login page
  if (!payload) {
    console.log("Middleware -> Token invalid or missing, redirecting to login");
    const loginUrl = new URL("/login", req.url);
    // Remember the intended destination to redirect back after login
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // If authorized, proceed to the requested page
  return NextResponse.next();
}

// Specify the paths for which this middleware should execute
export const config = {
  matcher: ["/spots/add/:path*", "/spots/manage/:path*"],
};