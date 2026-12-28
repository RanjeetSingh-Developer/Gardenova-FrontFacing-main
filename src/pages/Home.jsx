import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import WhyGardenova from "../components/WhyGardenova";
import AIGardenVision from "../components/AIGardenVision";
import PhotoBand from "../components/PhotoBand";
import HowItWorks from "../components/HowItWorks";
import Features from "../components/Features";
import PlantLovers from "../components/PlantLovers";
import AppScreenshots from "../components/AppScreenshots";
import Testimonials from "../components/Testimonials";
import BlogPreview from "../components/BlogPreview";
import DownloadCTA from "../components/DownloadCTA";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import PageSeo from "../components/PageSeo";
import { homeFaq } from "../data/faqContent";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://gardenova.ai/#organization",
      name: "Gardenova",
      url: "https://gardenova.ai/",
      logo: "https://gardenova.ai/logo.png",
      description:
        "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
    },
    {
      "@type": "WebSite",
      "@id": "https://gardenova.ai/#website",
      url: "https://gardenova.ai/",
      name: "Gardenova AI: Free AI Gardening & Garden Design App",
      description:
        "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
    publisher: { "@id": "https://gardenova.ai/#organization" },
    inLanguage: "en-US",
  },
  {
    "@type": "MobileApplication",
    "@id": "https://gardenova.ai/#app",
    name: "Gardenova",
    url: "https://gardenova.ai/",
    description:
      "Gardenova AI is a free AI gardening and garden design app that identifies plants, solves plant problems, and helps you grow a healthier garden with ease.",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "iOS, Android",
      publisher: { "@id": "https://gardenova.ai/#organization" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/PreOrder",
      },
      sameAs:
        "https://play.google.com/store/apps/details?id=com.gardenova.digisoft&pcampaignid=web_share",
    },
  ],
};

export default function Home() {
  return (
    <div className="gardenova-app" id="top"> 
      <PageSeo
        title="AI Plant Identifier & Garden Design App | Gardenova"
        description="Gardenova is an AI-powered garden design app and plant identifier that solves plant problems, identifies plants, and offers AI landscape design."
        path="/"
        schema={homeSchema}
      />
      <Navbar onHero />
      <main>
        <Hero />
        <Stats />
        <WhyGardenova />
        <AIGardenVision />
        <PhotoBand />
        <HowItWorks />
        <Features />
        <PlantLovers />
        <AppScreenshots />
        <Testimonials />
        <BlogPreview />
        <DownloadCTA />
        <FaqSection
          title="Everything You Want to Know About Gardenova AI"
          items={homeFaq}
          radioName="home-faq"
          initialVisibleCount={6}
        />
      </main>
      <Footer />
    </div>
  );
}
