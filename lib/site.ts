const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

export const SITE_URL = siteUrl.replace(/\/+$/, "");