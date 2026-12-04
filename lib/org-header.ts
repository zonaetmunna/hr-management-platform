// Set by middleware from the URL; read by getTenant(). Middleware always
// overwrites it, so a client can't pick an org by sending the header itself.
export const ORG_HEADER = "x-org-slug"
