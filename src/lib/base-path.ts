/**
 * The folder the site lives in when it shares a domain with something else,
 * e.g. "/portfolio". Empty when the site has the domain to itself.
 * Set with BASE_PATH at build time (see next.config.ts).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Adds the folder to a root-relative address that Next does not rewrite itself (plain <a>, fetch, images). */
export const withBase = (path: string) => (BASE_PATH && path.startsWith("/") && !path.startsWith(`${BASE_PATH}/`) ? BASE_PATH + path : path);
