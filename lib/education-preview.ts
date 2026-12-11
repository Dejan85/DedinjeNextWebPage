// Server-only switch for reviewing the email content before its CMS publication.
export const EDUCATION_CONTENT_PREVIEW =
  process.env.VERCEL_ENV === "preview" &&
  process.env.EDUKACIJA_CONTENT_PREVIEW === "true";
