import { Helmet } from "react-helmet-async";

const SITE_URL = "https://gardenova.ai";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const DEFAULT_TITLE = "Gardenova AI: Free AI Gardening & Garden Design App";
const DEFAULT_DESCRIPTION =
  "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.";

const baseGraph = [
  {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Gardenova",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
  },
  {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Gardenova AI: Free AI Gardening & Garden Design App",
    description:
      "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  },
  {
    "@type": "MobileApplication",
    "@id": `${SITE_URL}/#app`,
    name: "Gardenova",
    url: `${SITE_URL}/`,
    description:
      "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android",
    publisher: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder",
    },
    sameAs:
      "https://play.google.com/store/apps/details?id=com.gardenova.digisoft&pcampaignid=web_share",
  },
];

function normalizePath(path = "/") {
  if (!path) return "/";
  if (path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function buildUrl(path = "/") {
  return `${SITE_URL}${normalizePath(path)}`;
}

export function createBreadcrumb(path, name) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${buildUrl(path)}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: buildUrl(path),
      },
    ],
  };
}

export function createPageSchema(pageNode, extraNodes = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [...baseGraph, pageNode, ...extraNodes],
  };
}

export default function PageSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  schema,
}) {
  const url = buildUrl(path);

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Gardenova" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schema ? (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      ) : null}
    </Helmet>
  );
}
