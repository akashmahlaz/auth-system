import { NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the pathname is a protected route
  const isProtectedRoute = pathname.startsWith("/dashboard")

  // Check if the pathname is an auth route
  const isAuthRoute = pathname.startsWith("/signin") || pathname.startsWith("/signup")

  // Get the token
  const token = await getToken({ req: request })

  // If the route is protected and the user is not authenticated, redirect to the sign-in page
  if (isProtectedRoute && !token) {
    const url = new URL("/signin", request.url)
    url.searchParams.set("callbackUrl", encodeURI(pathname))
    return NextResponse.redirect(url)
  }

  // If the route is an auth route and the user is authenticated, redirect to the dashboard
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/signin", "/signup"],
}
