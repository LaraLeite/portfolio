
import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";

export function proxy(request: NextRequest) {
  const password = process.env.PORTFOLIO_PASSWORD;

  // Never allow access if the password is not configured
  if (!password) {
    return new NextResponse("Access protection is not configured.", {
      status: 503,
    });
  }

  const authorization = request.headers.get("authorization");

  if (authorization?.startsWith("Basic ")) {
    try {
      const credentials = Buffer.from(
        authorization.slice(6),
        "base64"
      );

      const expected = Buffer.from(`visitor:${password}`);

      if (
        credentials.length === expected.length &&
        timingSafeEqual(credentials, expected)
      ) {
        return NextResponse.next();
      }
    } catch {
      // Invalid credentials
    }
  }

  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Portfolio Access", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static).*)",
  ],
};
