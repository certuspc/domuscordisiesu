export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3101"
).replace(/\/+$/, "");

export const SITE_NAME = "Domus Cordis Iesu";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const META_DESCRIPTION_MAX = 158;

export function metaDescription(text: string | null | undefined): string | undefined {
  const clean = text?.replace(/\s+/g, " ").trim();
  if (!clean) return undefined;
  if (clean.length <= META_DESCRIPTION_MAX) return clean;

  const firstSentence = clean.match(/^[^.!?]+[.!?]/)?.[0];
  if (
    firstSentence &&
    firstSentence.length >= 80 &&
    firstSentence.length <= META_DESCRIPTION_MAX
  ) {
    return firstSentence;
  }

  const cut = clean.slice(0, META_DESCRIPTION_MAX);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:]$/, "")}…`;
}

export function openGraphMetadata(opts: {
  title: string;
  description?: string;
  url: string;
  type?: "website" | "article" | "profile";
  image?: string | null;
  publishedTime?: string | null;
  modifiedTime?: string | null;
  authorName?: string | null;
}) {
  const images = opts.image ? [{ url: opts.image }] : undefined;

  return {
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.url,
      siteName: SITE_NAME,
      locale: "es_UY",
      type: opts.type ?? "website",
      images,
      ...(opts.type === "article" && {
        publishedTime: opts.publishedTime ?? undefined,
        modifiedTime: opts.modifiedTime ?? undefined,
        authors: opts.authorName ? [opts.authorName] : undefined,
      }),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: opts.title,
      description: opts.description,
      images,
    },
  } as const;
}
