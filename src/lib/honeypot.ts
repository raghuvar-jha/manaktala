// Kept free of Zod so the home page doesn't have to load it.

/**
 * Hidden form field that people never see. Bots fill it in, and the API then
 * pretends to accept the request without saving it.
 */
export const HONEYPOT_FIELD = "website";
