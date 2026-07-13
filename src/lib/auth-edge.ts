import { jwtVerify } from "jose";

// Next.js middleware runs on the Edge runtime, which doesn't support the
// Node "crypto" module that `jsonwebtoken` relies on. `jose` is Edge-safe,
// so middleware uses this lightweight verifier while API routes (Node
// runtime) keep using `jsonwebtoken` from lib/auth.ts.
export async function verifyTokenEdge(token: string) {
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload as { userId: string; email: string; role: "user" | "admin"; name: string };
  } catch {
    return null;
  }
}
