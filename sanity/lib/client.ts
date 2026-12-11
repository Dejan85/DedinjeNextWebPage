import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "haygvfxq",
  dataset: "production",
  apiVersion: "2024-01-01",
  // Public pages must never select an older draft instead of published content.
  perspective: "published",
  useCdn: false, // set to `true` for production
  token: process.env.SANITY_API_TOKEN,
  // Timeout after 5 seconds if server is not available
  requestTagPrefix: "sanity",
  fetch: {
    cache: "no-store",
  },
});
