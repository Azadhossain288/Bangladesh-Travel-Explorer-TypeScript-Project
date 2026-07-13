// Kept separate from lib/auth.ts (which imports the Node-only `jsonwebtoken`
// package) so middleware.ts — which runs on the Edge runtime — can use the
// cookie name without pulling Node-only code into the Edge bundle.
export const AUTH_COOKIE_NAME = "bte_token";
