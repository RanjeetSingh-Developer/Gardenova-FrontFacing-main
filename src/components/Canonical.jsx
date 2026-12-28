// components/Canonical.jsx
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://gardenova.ai";

export default function Canonical({ overridePath }) {
  const location = useLocation();
  const path = overridePath || location.pathname;

  // strip trailing slash (except root) to avoid duplicate-content issues
  const cleanPath = path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;

  const canonicalUrl = `${SITE_URL}${cleanPath}`;

  return (
    <Helmet>
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
}