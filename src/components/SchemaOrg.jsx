// SchemaOrg.jsx
import { Helmet } from 'react-helmet-async';

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://gardenova.ai/#organization",
      "name": "Gardenova",
      "url": "https://gardenova.ai/",
      "logo": "https://gardenova.ai/logo.png",
      "description": "Gardenova AI is a free AI gardening and garden design app that helps you create stunning landscapes, plants Identifiers, and design smarter gardens."
    },
    {
      "@type": "WebSite",
      "@id": "https://gardenova.ai/#website",
      "url": "https://gardenova.ai/",
      "name": "Gardenova AI: Free AI Gardening & Garden Design App",
      "description": "Gardenova AI is a free AI gardening and garden design app that helps you create stunning landscapes, plants identifiers, and design smarter gardens.",
      "publisher": { "@id": "https://gardenova.ai/#organization" },
      "inLanguage": "en-US"
    },
    {
      "@type": "MobileApplication",
      "@id": "https://gardenova.ai/#app",
      "name": "Gardenova",
      "url": "https://gardenova.ai/",
      "description": "Gardenova AI is a free AI gardening and garden design app that helps you create stunning landscapes, plants identifiers, and design smarter gardens.",
      "applicationCategory": "LifestyleApplication",
      "operatingSystem": "iOS, Android",
      "publisher": { "@id": "https://gardenova.ai/#organization" },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/PreOrder"
      },
      "sameAs": "https://play.google.com/store/apps/details?id=com.gardenova.digisoft&pcampaignid=web_share"
    }
  ]
};

function SchemaOrg() {
  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}

export default SchemaOrg;