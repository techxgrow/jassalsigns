import Head from "next/head";

const SITE_URL = "https://www.jassalsignsedm.com";
const DEFAULT_OG_IMAGE = "/og/default.jpg";

export default function SeoHead({
  title,
  description = "",
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  children,
}) {
  const cleanDescription = description.replace(/\s+/g, " ").trim();

  let normalizedPath = path || "/";
  if (!normalizedPath.startsWith("/")) {
    normalizedPath = `/${normalizedPath}`;
  }
  if (normalizedPath !== "/") {
    normalizedPath = normalizedPath.replace(/\/+$/, "");
  }
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  const resolvedImage = (image || DEFAULT_OG_IMAGE).startsWith("http")
    ? image
    : `${SITE_URL}${(image || DEFAULT_OG_IMAGE).startsWith("/") ? "" : "/"}${image || DEFAULT_OG_IMAGE}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={cleanDescription} />
      {noindex && <meta name="robots" content="noindex, follow" />}
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Jassal Signs" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={cleanDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={resolvedImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={cleanDescription} />
      <meta name="twitter:image" content={resolvedImage} />

      {children}
    </Head>
  );
}
