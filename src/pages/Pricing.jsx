import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DownloadCTA from "../components/DownloadCTA";
import PricingFeaturesSlider from "../components/PricingFeaturesSlider";
import Testimonials from "../components/Testimonials";
import FaqSection from "../components/FaqSection";
import { pricingFaq } from "../data/faqContent";
import { fadeUp, stagger } from "../components/common";
import PageSeo, {
  createBreadcrumb,
  createPageSchema,
} from "../components/PageSeo";
import premium from "../assets/premim-mobile.png";
import { useState } from "react";


const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description:
      "Everything you need to start growing with confidence. No credit card required.",
    features: [
      "Up to 10 plants in your garden",
      "Basic watering reminders",
      "Plant care guides library",
      "Community tips and seasonal alerts",
    ],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Premium",
    price: "Free",
    period: "for 3 months, then flexible plans",
    description:
      "Unlock the full power of AI garden planning during early access.",
    badge: "Early access",
    features: [
      "Unlimited plants and gardens",
      "AI Garden Vision space planning",
      "Personalized care for every plant",
      "Seasonal and climate-smart guidance",
      "Priority support at launch",
    ],
    cta: "Join Early Access",
    featured: true,
  },
  {
    name: "Pro",
    price: "Coming soon",
    period: "for dedicated gardeners",
    description:
      "Advanced tools for larger gardens, landscapes, and power users.",
    features: [
      "Everything in Premium",
      "Multi-garden and property management",
      "Expert consultation credits",
      "Export and share garden plans",
      "Early access to new AI features",
    ],
    cta: "Notify Me",
    featured: false,
    disabled: true,
  },
];
const pricing = {
  starter: {
    monthly: 99,
    yearly: 999, // example
  },
  plus: {
    monthly: 199,
    yearly: 1999,
  },
  pro: {
    monthly: 299,
    yearly: 2999,
  },
};

const pricingSchema = createPageSchema(
  {
    "@type": "WebPage",
    "@id": "https://gardenova.ai/pricing#webpage",
    url: "https://gardenova.ai/pricing",
    name: "Gardenova AI Pricing | Affordable Plant & Garden App",
    description:
      "Explore Gardenova AI pricing for plant identification, disease diagnosis, garden design, and care tools. Choose an affordable plan for smarter gardening.",
    isPartOf: { "@id": "https://gardenova.ai/#website" },
    about: { "@id": "https://gardenova.ai/#app" },
    breadcrumb: { "@id": "https://gardenova.ai/pricing#breadcrumb" },
    inLanguage: "en-US",
  },
  [createBreadcrumb("/pricing", "Pricing")]
);

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  return (
    <div className="gardenova-app page-shell" id="top">
      <PageSeo
        title="Gardenova AI Pricing | Affordable Plant & Garden App"
        description="Explore Gardenova AI pricing for plant identification, disease diagnosis, garden design, and care tools. Choose an affordable plan for smarter gardening."
        path="/pricing"
        schema={pricingSchema}
      />
      <Navbar onHero />

      <main aria-label="Pricing">
        <section className="hero pricing-banner">
          <div className="pricing-container">
            <div className="hero-content">
              <h1>
                Simple <span>Pricing</span> for Every Type of Gardener
              </h1>
              <p>
                Start completely free and upgrade only when you are ready. Every
                Gardenova plan gives you access to AI-powered garden planning, plant
                care reminders, and smart plant tracking. No hidden fees. No complicated
                tiers. Just the right plan for where you are in your gardening journey.
              </p>
            </div>
          </div>
        </section>
        <section className="pricing-cards">
          <div className="pricing-container">
            <h1>Choose the Plan That Fits Your Garden</h1>
            <div className="cus_package">
              <label className="form-check-label" for="switchCheckChecked">Monthly</label>
              <div class="form-check form-switch">

                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="switchCheckChecked"
                  checked={isYearly}
                  onChange={() => setIsYearly(!isYearly)}
                />

              </div>
              <label className="form-check-label">Yearly</label>
            </div>
            <div className="pricing-cards-inner">
              <div className="cards-inner">
                <h5>Free</h5>
                <h4>
                  ₹0 <span>/ forever</span>
                </h4>
                <div className="cards-inner-content">
                  <p>The best way to start. No commitment, no card, no catch.</p>
                  <span>
                    First-time gardeners and anyone who wants to explore Gardenova before
                    committing.
                  </span>
                </div>
                <div className="cards-list">
                  <ul>
                    <p>What is included:</p>
                    <li>3 Plant Diagnosis Scans per month.</li>
                    <li>Basic Plant Care Reminders.</li>
                    <li>1 AI Landscape Generation.</li>
                    <li>Save up to 5 Plants.</li>
                  </ul>
                </div>
                <div className="card-bottom">
                  {/* <a href="#" className="cards-button">
                    Get Started Free
                  </a> */}
                  <span>&nbsp;No credit card required. Free forever.</span>
                </div>
                <div className="badge">
                  <p>Free</p>
                </div>
              </div>
              <div className="cards-inner">
                <h5>Starter Plan</h5>
                <h4>
                  ₹{isYearly ? pricing.starter.yearly : pricing.starter.monthly}
                  <span>
                    / {isYearly ? "year" : "month"}
                  </span>
                </h4>
                <div className="cards-inner-content">
                  <p>For gardeners who are getting serious about their plants.</p>
                  <span>
                    Home gardeners managing a small but growing plant collection who want
                    more scans, more saves, and an ad-free experience.
                  </span>
                </div>
                <div className="cards-list">
                  <ul>
                    <p>What is included:</p>
                    <li>15 Plant Diagnosis Scans per month.</li>
                    <li>2 AI Landscape Generations.</li>
                    <li>Save up to 25 Plants Ad-Free Experience.</li>
                  </ul>
                </div>
                <div className="card-bottom">
                  {/* <a href="#" className="cards-button">
                    Start for ₹99
                  </a> */}
                  <span>Cancel any time. No questions asked.</span>
                </div>
                <div className="badge">
                  <p>Most Affordable</p>
                </div>
              </div>
              <div className="cards-inner">
                <h5>Plus Plan</h5>
                <h4>
                  ₹{isYearly ? pricing.plus.yearly : pricing.plus.monthly}
                  <span>
                    / {isYearly ? "year" : "month"}
                  </span>
                </h4>

                <div className="cards-inner-content">
                  <p>The complete gardening companion for dedicated plant lovers</p>
                  <span>
                    Passionate gardeners who want unlimited plant tracking, AI assistance,
                    and high-quality garden visualizations.
                  </span>
                </div>
                <div className="cards-list">
                  <ul>
                    <p>What is included:</p>
                    <li>30 Plant Diagnosis Scans per month</li>
                    <li>5 AI Landscape Generations.</li>
                    <li>Unlimited Plants Saved AI Care Assistant.</li>
                    <li>HD Quality Renders.</li>
                    <li>Priority Support.</li>
                  </ul>
                </div>
                <div className="card-bottom">
                  {/* <a href="#" className="cards-button">
                    &nbsp;Start with Plus
                  </a> */}
                  <span>Our most popular plan. Loved by serious home gardeners.</span>
                </div>
                <div className="badge">
                  <p>Most Popular</p>
                </div>
              </div>
              <div className="cards-inner">
                <h5>Pro Plan</h5>
                <h4>
                  ₹{isYearly ? pricing.pro.yearly : pricing.pro.monthly}
                  <span>
                    / {isYearly ? "year" : "month"}
                  </span>
                </h4>
                <div className="cards-inner-content">
                  <p>Maximum power for gardeners who want everything Gardenova offers.</p>
                  <span>
                    Advanced gardeners, garden designers, and enthusiasts who want the
                    highest scan limits, premium visual styles, and professional export
                    options.
                  </span>
                </div>
                <div className="cards-list">
                  <ul>
                    <p>What is included:</p>
                    <li>50 Plant Diagnosis Scans per month.</li>
                    <li>10 AI Landscape Generations.</li>
                    <li>PDF Garden Plan Export Priority Generation.</li>
                    <li>Premium Styles and Themes.</li>
                  </ul>
                </div>
                <div className="card-bottom">
                  {/* <a href="#" className="cards-button">
                    Go Pro for ₹299
                  </a> */}
                  <span>&nbsp;&nbsp;No credit card required. Free forever.</span>
                </div>
                <div className="badge">
                  <p>Best Value</p>
                </div>
              </div>
            </div>
            <p className="pricing-plan-bottom-p">
              Free forever plan available. <span>No credit card required</span>. Cancel
              any time.
            </p>
          </div>
        </section>
        <section className="pricing-table">
          <div className="pricing-container">
            <div className="pricing-table-content">
              <p className="sub-heading">
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M11.5156 3.8457C11.6454 3.34691 12.3546 3.34692 12.4844 3.8457L13.8457 9.08008C13.9826 9.60623 14.3938 10.0174 14.9199 10.1543L20.1543 11.5156C20.6531 11.6454 20.6531 12.3546 20.1543 12.4844L14.9199 13.8457C14.3938 13.9826 13.9826 14.3938 13.8457 14.9199L12.4844 20.1543C12.3546 20.6531 11.6454 20.6531 11.5156 20.1543L10.1543 14.9199C10.0174 14.3938 9.60623 13.9826 9.08008 13.8457L3.8457 12.4844C3.34691 12.3546 3.34692 11.6454 3.8457 11.5156L9.08008 10.1543C9.60623 10.0174 10.0174 9.60623 10.1543 9.08008L11.5156 3.8457Z"
                    stroke="#00AE54"
                  />
                  <path
                    d="M17 5H19M19 5H21M19 5V3M19 5V7"
                    stroke="#00AE54"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={5} cy={19} r="1.5" stroke="#00AE54" />
                </svg>
                FEATURE HIGHLIGHTS
              </p>
              <h2>
                Compare Every Plan <span>Side by Side</span>
              </h2>
            </div>
            <div className="cust-pricing-table">
              <div className="relative overflow-hidden shadow-md rounded-lg">
                <table className="table-fixed w-full text-left">
                  <thead
                    className="uppercase bg-[#6b7280] text-[#e5e7eb]"
                    style={{
                      backgroundColor: "rgb(107, 114, 128)",
                      color: "rgb(229, 231, 235)"
                    }}
                  >
                    <tr>
                      <td className="py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          width={31}
                          height={31}
                          viewBox="0 0 31 31"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                        >
                          <rect
                            width={31}
                            height={31}
                            fill="url(#pattern0_1318_3310)"
                          />
                          <defs>
                            <pattern
                              id="pattern0_1318_3310"
                              patternContentUnits="objectBoundingBox"
                              width={1}
                              height={1}
                            >
                              <use
                                xlinkHref="#image0_1318_3310"
                                transform="scale(0.01)"
                              />
                            </pattern>
                            <image
                              id="image0_1318_3310"
                              width={100}
                              height={100}
                              preserveAspectRatio="none"
                              xlinkHref="data:image/png;base64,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"
                            />
                          </defs>
                        </svg>
                        Feature
                      </td>
                      <td className="py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          width={25}
                          height={25}
                          viewBox="0 0 25 25"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                        >
                          <rect
                            width={25}
                            height={25}
                            fill="url(#pattern0_1318_3516)"
                          />
                          <defs>
                            <pattern
                              id="pattern0_1318_3516"
                              patternContentUnits="objectBoundingBox"
                              width={1}
                              height={1}
                            >
                              <use
                                xlinkHref="#image0_1318_3516"
                                transform="scale(0.01)"
                              />
                            </pattern>
                            <image
                              id="image0_1318_3516"
                              width={100}
                              height={100}
                              preserveAspectRatio="none"
                              xlinkHref="data:image/png;base64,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"
                            />
                          </defs>
                        </svg>
                        Free
                      </td>
                      <td className="py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          width={27}
                          height={27}
                          viewBox="0 0 27 27"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                        >
                          <rect
                            width={27}
                            height={27}
                            fill="url(#pattern0_1318_4127)"
                          />
                          <defs>
                            <pattern
                              id="pattern0_1318_4127"
                              patternContentUnits="objectBoundingBox"
                              width={1}
                              height={1}
                            >
                              <use
                                xlinkHref="#image0_1318_4127"
                                transform="scale(0.01)"
                              />
                            </pattern>
                            <image
                              id="image0_1318_4127"
                              width={100}
                              height={100}
                              preserveAspectRatio="none"
                              xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAQAElEQVR4AexcCXhURbb+z+3u7AtL2JFNUAkgWwSFhOAMPg0hCfAGZtTxubwZnU10lARHZnxxHB0Vxhl9b77vOd88nXHBNzICCZCguACBoGyCEEB9ihAkQMKaPd19zzvV0El3p5fbnU5svy/3q9NVderUqbr136pzqu5NNHRfETUC3YBEFBxANyDdgETYCERYd7pnSDcgETYCEdad7hnSDUiEjUCEdad7hnQDEmEjEGHd6ZwZEmE3GUp3+MDcKVyR97jQMqHH+eDcAonv5gO507lyQWwoOo3U6QbEyyjJ4P8U0LdL0WNCi4UeA/MzEr8Eoq242FIj4LzGn8wfIbywhk4BpJALtUUb56SHtaddpIwP5yZC5+dk4P2NTZx053aYbLv5QF6qpMMW/DUaciOx23ZMIubV89fMfSGrJCs6ZEXfREUrrgYhxljT1AOMJ43JGpPqFECIMWtQDKcAfK+pKXpXTnHOGGPdiQAps+mI9LvFcE8IEw3LGhDsFEAAmkUEDI+3R4MwlnVt15zVcx/At+LiYQD9H4xfJ4yLBpYMOyCFH8w0yxN2vWq6X4yOOBNLltQS8Kc5a/JeW/DmggRVFknE+/OuEFvwiBjqCrEfu6RvxuwCy4JFujL2UiU8IeyAJJjjx8vkiFfdkxhD4+wqeYmYbm80W8uz/xl+7+RSA8Z/+fOsJAHgbqH3QfyVzOTfS21jQIggWK+Ret+nMWuLVDZcFHZAdMY01871jdKRYOY2FmEcmew7s9fkzWpjdk2KZfbywdxsmQ1voMVyUlp9SehGEBkfh+bzQM0+4GhpCo4UP8vFeJrXYpToCUsw3hGDzZHGU9xEZZoMjbO5sQDqRTqVZq+eez+64OKKnDF8MO9p9E2uBNM6EH4AkPHNHetAvZiKqnLg683Axa8AXe6JMUx0LQHjUwFlm4DzM4nFmUHIV9gBkbkw3rM3vaMYia6zRAkQzILVC2JXni8sLDTSD1XLMPGuydfwJzf9hityPwa0AzJoS6RyfyHjoaUWOHNQZsMG4NROoLHae10SWCArA+HP0s4JXk/r+L0+v+AP+gRtL8M6EC/ummwhna/27DUJY5irLZF8a2BatGv83r9NfvFeSyuvAwn+IDWBd11fgZhBh2CK+y1AExDUxXViH/6K03v+hMr3T+LC54BuDaxBE18mYTDQf4oFQ7Kz0X/af6J32gUun/CnwJXbJMIKyMXm/leDKKpNfVuql9iSHp6zpK34jgF9T67KWZsT18YKMRUXV4zYfqnSj+AU6LRHKvwEJgyksWt/TDdW/hJNGAwNWfLUvyZldULuQTMBcTLp+kwCht4C9J0MxA8AFF9JmqI0JA15gMvHzlNZIxRWQGR2jPPX6JB4F4+rnaA2x26jEnGLja/t7XQIIyrZzakQju/AditsdWthtU+lcWsm05iiF+maYlmnLlWhhbBTNjZQLu5AFGTk8UOYzG8LCHY4QMiSGTEVSLwCIAEHXi4iwBT7Cy8lXllhBUTsx9VeW7nM7GnRkSR0Odsu0qBlNlisRVkdOW6RM5t2ij0ZrbbhbQuOvZeDynWrxRg/L0Y5nQtlTnjIO863Bs3NxfC8f8XQ2TPQf6rJLwge9WXNEw+gHdMrI6yASAtDhPyGobHisfiRIOAmc3P0CpkpJj9ivouaL77ntVB5RbVHgePiJR1/Hx62YaDUWQRCGSbhmAOcd5L/hSvybhMXeRXsOCV7jhVSLktPEN6ZKAXLqmBtWK6SRiisgDAoICC9xJa47Uu89JKB+Q0m619l7RZ8vAj4Y00Znoe6E2XQbbKPFk3Nl/cNx94GqvcCLZL3VV8Z5sTBg9BvyiIMyJAKeD0kEJz6rQ1WcZEfpfRDG52sQHGYAWFZTAM1CQyJlacmgBhpuGvOmrnqfUQASfdiopV2mrpzBk6W98Sx0jtRuXm1DEqjAOQu6MxpMhH9GWannNGYUSOir8LevBDnrHE07YA6ARCWsRA2QJhBxMYA6SOzJFadcQXoozzij2UX5eYGEPNaTDedu0Czra9QHuajEb1FSOl5VeI6uIFgwDBLJb/BCQIjF9UXBohz8G907YaVdOMmw7bDqT9sgDy9NbsHkcH1VRaiQXLw6OyEr5hAGtm1V+X4frgvGSN88ZYaMWHBu2KUV2J4TjGGZjeJYfbvHQVSbG8BaiuBkzsu4su1G/Bl0UpUF5WGAoJrU2EDJNpEca6KA6X7x9hlq86BxABCkq5rr4Zi5NW7bzHKOWKcX5HXrtWiq1gwvg3kOH2G4wrmpxWEjy7t3qv3AA1VSSD9h6KmGHWoEofgFaEc/gCyUxRukCFsgADWoPYPJhIXPtoAIHJDxDS90Wwz/D6Ft6bezrunH8HFploQikXFHULxQsEHW5N4ZF8CJ7YCx+QIxQGCOpf00neiFMT2uQMp44qReH0tf3TdNv7gmmHBNBo2QOxsjgmmYSU7WI5TBBeVDEhiTwpvfmu+bIP9i/L2sfejx5WvISZFBkIZC//yXkuZq9B8dgOqdmzBsXeacGY/0HQGYK8gQEAAUuQIb8jNwADZlyaNEF6/GCQMnIaegw7zlpF9vLbjhRk2QHR7cEuW6ku0xugpBl6lAxEREi3Evw0kh6jej4NCuC03w3xxCE0qy6JZVZnQua+437dBx2owZLpID0geo1gZYzcQBH9TtBR6BEtCNMxJf/Dg+syG0HPvuuTY3UtvvMu6cvtH665Z/2nS78xbk+fftTZHJfhX4lKqlqOLR2tkf/JXfFU6w+EdjS1a62qYKQ+1lIs3kLtgAYbe9H0MynwfQ7KaL80EHyC4NOFImsxXOmIDP2EDhHVqNtBeO5HeAojZcC/Iouvaz9spcWVY66tcs+3SCoQLl21C5TtAzd4U1B79EbjloBjjfUK/5iI4joCYF5jkPcosrsh9ERXNVTDHFSG6x3dgsgT38OmNZe364YNheCh81G9layZuaM0EkVAd6BcdeKPoVKmD75ClQ9YMJ8cjttf+ALZGd4WeIPi2CdeC6AnE9znMH008gwMNF6StjQDdK3xZoxD81Xj6GCr3LzVaUY2HUVm/cnqL7udMwm9V9JNZ4l+irVSW74E5q+antXHcUzR1/3bUnRwou/PXce7TIzhRpkPNBN8gQAZbjLCMdx8Xw5wwpBc0c2ieGXMzms7vw8UjSzF5+zBaCPcHBL6vsAEyvDpBLRVB70xV1xLlPUmckEobISae6U+Opn9ymm7Y90NKPzwCTWf7iXd0p8ivE2obGEEWMb2B3vLGwOkdJRq0CaKoXWA0g3gdCHfKDqQPTd48gW745ClphtvJ+mGEDZCFC1fa5cZP+GnLb1GKQW9LKZEzGsMf3lEOaoReEcpBbPwgJI16Ul4kHYECYWA6kDwCMEUrtcGTcoOt9ZVoulCI2Kh+lFqcQ6lFr7i+UwlWadgAcTRMfNARh/ATDCBgMnyU4jDMB+alc0Xe8xgway9SUpciYfDwDoHQdBaOvYk6Qa589wqc2FSIQyvLxSEolDkyGkAII3CpSngBAe2+pDb43wRZstS+xEhNO3FsIDmuyPkOO70j0pWXs0jqqLd+EgUZ1ExorAFqPpHdupzKy+k+lKdmb25TxEgFaf8BS/JBfn/Al1w26nXefI3sEttEjKTCDAjkkMdIs+1lSFjq6xSJOhT4iwXJAoQAoL2HjnhHkMs5E5RTULUNYqQhx+pS4BLUctdjJKCWv+HZwGAxb/2mDEev1NvQ+6ptvCPtXRfpgEnDgPzo3dx+cuo6ZnZRblr2mrxZrbR67uTsVfNGz35r/tBjtQkfigWrD9iqDwGjy5Z0utqHCqCx5SmAxDggtIv13WKcC0CmYeKhDcb5Lx+ArUkOsmSv7qqRTEBvMWVDbgJ6SawcBEjP3GTkMYsf9F3HcY4r30/aQ4NvyeEW/eZhMdhiYSojpo2tBOwSI3tQ0/SvjjRbT5fVWKJ3nrNg3wUzPqszo6pJQ62N5ATCt25nSbJF97wlZ5FnLDs7T5YzTzJCzrTBmHm/eEe/lsOqUTR2bZoY52WUuuoo5eBr2aW/IHGGaBoCxgMSb0VUoo7BmUCyzAwSYITpN2hxC/2WuxQaBsSq1715RaxNu6G3NWZ4vA2+dtcMMjfYCeetmgMMBcqe8xZsPROFvRcsOC4ANevy5Lh0wpnUhJ0ktsSZ9xkT7/RZxiyngD5L2xfo2IIxkyaId/QkjSn2+dW7gOIAB8NnL5Djk1OwJLbX5ZNjEwPks9CtwDAghTduaiLQCvU8DInVMbVnC9THb2ZiN4W+MkrqgpXwhcyaD89aoEA61ayJp+xeIzmA+8tgXSP2vS5r9Ed3jQFyGmbg0J77A0g5isW2yxBY/inLWcBTZ0cF9WNv1mFtktmnMoHJMCBKla7Tf0mn1NhCfQc6VI7Pp/S0YYjEJnKwlZghUsvY4VozdsrsqWmh1jo9LIH0cHlxXrHP/Q6NWfMmQN8HKwdDF/8UgS8dS9XLrICCFbk5IjNdyH9gncXu2NFUU4WLR3Mo/WCF/wptpUEBsiRz/SEQvd9WHbBojOECyNReVgyKtaNtaF2lfKcbZXmruGiBAkduA2rJkhngs4LGpoCf1ChQaGzR9TRmbW+0UE/plLIr/y02wvs3oUR9UNtyo89GWwvo1tZkuwQfF1a+tDEJTQOiafzbZpq8bSClHyoRvuGgGZZ0CpL9OWfSNbYIEiPj7UjraYX61Me1zEhaLV/7BRi5ISSafdXgA2vnrS72VeqNTxPXnBf78C6NKfopNJMAw95BYQR+8oGp3toQwD9BTPRYaWM5jSn+mNL+4r0Nr5XdmUEDkj99Q6nY5I/d1bTl4kyMcUk2Bxn5sqStJnBebMxhsTGJosOV70wT6Am5+UBrmlO8XUyjV2+W+rKza1ekGEbsgvqgTsm6E/MyunLlBXdmaDm/gHhTSQSWSk97K3PlqVmiZosy/Mp7ci3zl64WQ2/zMuTCKlo7T9kHf7WNlNFR71IU+MUWIdprXV1Ty5XXomCZWrAVlPzQE/FvibdzQKX9kVKuDH9aDyuSjbizl5XVtKialzOOSK+OYrrXkQzyZ8/hL4r3HP78rJP20VM/2m96Ap60z/RUnlPGV7zfSz3F2xv1jFsbUv/fg+xmq7jnnbcW+Euok11i7RF/Mq5laukaL6CMSrDByGxxzBCGfkkHy3qs3bp6/urTl/LB/TI4QZa6nk5iio62I05eULgTIyrKKeMr9lZP8cCmRLc6hKA/+HDeVUiAqMr5M9avZ5CcF6lcYCIRGRijY7IAo+yMZP0GTWOpwuJl0z3r5q0x3I6nUjFHLieAnqWdk5dON4WqOWRAVINSeQmYLz/JihOYFBiTetjQN8BbQp2JBsXq29bPW6P+WCawYh8SDIQ0s3yoM8TWWDtlSNCLkIypF65B1uKM9btF9AWhoILaRI5OtGFUgh3+OhBntp8LSrEXYSb4PA7xIh4WFjF/Faoif+NhSGd9nHkpmEK66YEx/DuCmgAACM1JREFUdlybbIPaXHprrN6qyTtWbyXGeSZNf8e4dMclxQk9ee3oKw3vzD1b7DAghWlrG0D0Y1k32VO5kbw64Z0ooKilzFPeCory5AWbv3bUqB0M2htsvVDlpa1XSI6/Q63fYUBUw/kZ6zaJ9/SMSodCygubIKAkeZxjsU6WUPS51lGDQzoVMLPuyu+UNKO6ha3PdkR3WABRHahLn7IUpBepdCiklq3xSVa4floqD5rdm67CD2aa/7A5a+KyLVk/XlaWvXRZWdbTz27JevS58pt7eZOfmDpiowBj2E33piMgj7lRjn0WTh09Orjjfw/FYQOkkAr1OGuT+ixfXjx7tOKW9Z2RWYaxifbWszALsZv7+MyWOVOWlc1+Kd4cf07O4PfIUvkXGYTfAbREBvxJm9W0Hj6uideMXMZMtzFxyB6QD9WQZWqvxkifOHrUJl8yRvlhA0Q1+PMbN9Vpum2ODNLnKh8KqZPeseKBqde5cSZynA89Vz5n0DNlt/xDI/0j0Xm36Pd6zEEarv/zBzO9lkk9TBp95Rt6bfwIAeZ7Z87yS8eO2jYHS0e+sm75+OOmXe++V3f4xMkWAZlnTrx6xOTxqaP2qDY6SmEFRHXm4cx3KtlGMwjYofKhEEnlVDmgTInWq2Qpmm636x9r0AK+BhUr8aF6KPy1mZY2sEGAeauyEsfOntMy/dGZs1pm5df2zIrDzZkf7qrN3LjpbOaaktMz3t9ak7bv4PlryrfWb5s0etRmIgqbfQo7IGowCm4sORlVyzMYeF6OLrzaASXnjwQTRGncS5al90Suj5BbYFEsM+WQvKxfLcm/MPNSs8We7SYUREaXztY3WFF1qhGffXEBu/fVYFN5FT7cXY2Dn51D5Yl6nL/YAt0ugkHoDVa0UwBRnVg0u7S5IKPkQWiUBsJbwrMJ+Q6OvYxe7iGQJcC4nbAKEKeZKJ9Mtv75GaWp+Zml8wsySu8rmFH61EPT3j7rUd9n9uyZlt7Hvq5HxafnZNBPY9M2L4OvUPKpoXMKOg0QZ3cLppfszU8v+Z6VeaAM7m1CT0vZCnnO3hB6XtL3sK5dJWdjowia23sWkfUAg4vtRNcUpK9fnj/9ndPowHW8qn7c519ewMnTjahvsMkJkPTGoD4S7yMpMQpRsVF1BqsYFut0QJw9eXRGafXijJI3hH6Vn1Fye0FGyW1CD0r65YLMdQGdAB36mw0ZU+f9KmN9h49TnH0yEsvYIz7OjP5943DVlclIuzYFM2/oj+smpGDogDj1x4ZG1BiW0QxLfoOC8uwetpgS71Kudbi6oZlk8fNQZjYReiRF4YqB8Ui9qieun9wHM6cPkLgvxlzdw8FPTo6CplCSurpZPF6Jwxm+FYDI/S96aNpK2XiF79Z1DWd69YzB0CsSMG50T0y7rh8ypw3A5PEpjpkwoF+szAwLxIOCn6vaT1lIRZEPiM57F6eXbAzp7vxUGjeq5/KJY3th5LAk9E2JRWyMCUYv8ejQ1Gw/fveCkYY/gDOqO6IAIbHinh0nolc8ed7ywfLu/sGoHbJ5CHiqoAbf0x3eXH4SR49f/Fj6JqtpsC37l48oQHQbkj27ayNNucye7A7n1WASaz8VS9LiVCZp1NXbWvciu9ReZPtJcYvd9yIxsVpjj5SUO5z1whlHFCAwcR/Xm5Ons+GRjHXHXHnhTN9z68jyqurK+z7/8iwuDX4VPtpzunUjeMHLRjAuFvahg+PTHrnvSsexTjj7o3RFFiA6JahOtRF16OS0TY/v1NJF3/3bnl0rHm2oPw6LGV6NuEm8r9hoO3TboZYDFS9f/eiiSQfRSVdkAaJxrNt9EkL+WxM3PQEyG1a98PttW59bVbZpCT4qX4Id2x9xo+1bl2DzpqXYvfPv95SX/v2LAOo6VBxRgBDI5no30rmLrvnOTJtN9p/LEun76EXHuk/3fPh6Z/ZB6ZZ7VlGEkM7uH9955juxmwd37jwp+50HvDfB58H0E+9l4eVGFiAauW/+PPPhvfd22j7d89Fr8UlU5llAwP2f7dv+tSe/M/IRBYgOanK7SZ3cbYpbYedkbvlZ4gvzFifBSXMfSqpSQHVOa+21RhQgGvQq1y6yZh/omu+KdK+BluSUK8xwUp8hppC/sQqlvxEFiE7w+Iqcpqr/Jx/KjYVcR9cz2uoCOnGla76z0xEFSJTZskleTOhtN00965r6Z7XlOzf1zNbcRAbluLZigkm9sXRldWpa61TtQSp/8PriU7Iz2+5aTWd+Qn3248rrrDSxrYAIvVr1M+smtq1tzXdBIqIAUfcrHs2fVexC18abYpe55DsluWxz1nekbfdvt0hb9csZb7vZtU5p3EVpxAHycHrJ/zJ09RF3WzeJHny2LHv5m28uMLUxw5d6tmz2HHlPv1o0yuGJ/EqQg0Yr6/SoJLs0RBwgsmSwBtN9zOpLwLaxIPDDX/Wv376sLHuWDJY8zG1loaaWbc4Zvnzr7JeJuUjaTXLXw4VGXi271+l4LuIAUbe0WP2Zg4a7ZeBZ5Z0kg3YdwBuXl2Udl6d6xbItWcsEoCXB0LNbsx5fvjn7f54tu2UXk/0LaeMusVtu40CMf+RnlP7e2W5Xxm4d6cqGA7VVkF76D2h8K5gb2skSqS9YbpWBXCwAPR0MEdNjrPE9BG2yAOxtpq3QzPF3S5nbw4AuuiIWEHX/ChQy8UyGxxmXKgwzSRvnBYFf5GeU3B7u9/fBdDWiAVE3snj6hp3DqhImSPoeoYCvXEUmqCBL1mkG/cEWFTOyIKPE08MLSlc4hCMeEHWTCxeutMuT+7LQeOimESD8hIHfgfnvsuasDIZE3wom/FHih8VxSG/ImDKgIGP94kenru70l2HSpiP4+/lWAOJ6A/mZa4/kp5e8KE/zb/JnlN61OKNkYTAkoN5ekF7ykMTPFcwo3VZIhS4nA64tfTPpbx0g38wwdV2r3YB03VgbaqkbEEPD1HVC3YB03VgbaqkbEEPD1HVC3YB03VgbaqkbEEPD1HVC/w8AAP//9zKvUAAAAAZJREFUAwCoNjZQ/CwDJwAAAABJRU5ErkJggg=="
                            />
                          </defs>
                        </svg>
                        Starter
                      </td>
                      <td className="py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          width={26}
                          height={26}
                          viewBox="0 0 26 26"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                        >
                          <rect
                            width={26}
                            height={26}
                            fill="url(#pattern0_1313_3055)"
                          />
                          <defs>
                            <pattern
                              id="pattern0_1313_3055"
                              patternContentUnits="objectBoundingBox"
                              width={1}
                              height={1}
                            >
                              <use
                                xlinkHref="#image0_1313_3055"
                                transform="scale(0.01)"
                              />
                            </pattern>
                            <image
                              id="image0_1313_3055"
                              width={100}
                              height={100}
                              preserveAspectRatio="none"
                              xlinkHref="data:image/png;base64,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"
                            />
                          </defs>
                        </svg>
                        Plus
                      </td>
                      <td className="py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          width={24}
                          height={24}
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                        >
                          <rect
                            width={24}
                            height={24}
                            fill="url(#pattern0_1313_3056)"
                          />
                          <defs>
                            <pattern
                              id="pattern0_1313_3056"
                              patternContentUnits="objectBoundingBox"
                              width={1}
                              height={1}
                            >
                              <use
                                xlinkHref="#image0_1313_3056"
                                transform="scale(0.01)"
                              />
                            </pattern>
                            <image
                              id="image0_1313_3056"
                              width={100}
                              height={100}
                              preserveAspectRatio="none"
                              xlinkHref="data:image/png;base64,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"
                            />
                          </defs>
                        </svg>
                        Pro
                      </td>
                    </tr>
                  </thead>
                  <tbody
                    className="bg-white text-gray-500 bg-[#FFFFFF] text-[#6b7280]"
                    style={{
                      backgroundColor: "rgb(255, 255, 255)",
                      color: "rgb(107, 114, 128)"
                    }}
                  >
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M2.5 5.83333V4.16667C2.5 3.72464 2.67559 3.30072 2.98816 2.98816C3.30072 2.67559 3.72464 2.5 4.16667 2.5H5.83333"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M14.168 2.5H15.8346C16.2767 2.5 16.7006 2.67559 17.0131 2.98816C17.3257 3.30072 17.5013 3.72464 17.5013 4.16667V5.83333"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M17.5013 14.1641V15.8307C17.5013 16.2728 17.3257 16.6967 17.0131 17.0092C16.7006 17.3218 16.2767 17.4974 15.8346 17.4974H14.168"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.83333 17.4974H4.16667C3.72464 17.4974 3.30072 17.3218 2.98816 17.0092C2.67559 16.6967 2.5 16.2728 2.5 15.8307V14.1641"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.83203 10H14.1654"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Plant Diagnosis Scans
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        3 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        15 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        30 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        50 per month
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M8.28086 12.9143C8.20647 12.6259 8.05615 12.3627 7.84555 12.1521C7.63494 11.9415 7.37176 11.7912 7.08336 11.7168L1.97086 10.3984C1.88364 10.3737 1.80687 10.3211 1.75221 10.2488C1.69754 10.1765 1.66797 10.0883 1.66797 9.9976C1.66797 9.90693 1.69754 9.81874 1.75221 9.7464C1.80687 9.67406 1.88364 9.62153 1.97086 9.59677L7.08336 8.2776C7.37166 8.20327 7.63477 8.05308 7.84537 7.84264C8.05596 7.63219 8.20634 7.36918 8.28086 7.08094L9.5992 1.96844C9.6237 1.88087 9.67618 1.80372 9.74863 1.74877C9.82108 1.69381 9.90951 1.66406 10.0004 1.66406C10.0914 1.66406 10.1798 1.69381 10.2523 1.74877C10.3247 1.80372 10.3772 1.88087 10.4017 1.96844L11.7192 7.08094C11.7936 7.36933 11.9439 7.63252 12.1545 7.84312C12.3651 8.05372 12.6283 8.20404 12.9167 8.27844L18.0292 9.59594C18.1171 9.62019 18.1946 9.67261 18.2499 9.74517C18.3052 9.81772 18.3351 9.9064 18.3351 9.9976C18.3351 10.0888 18.3052 10.1775 18.2499 10.25C18.1946 10.3226 18.1171 10.375 18.0292 10.3993L12.9167 11.7168C12.6283 11.7912 12.3651 11.9415 12.1545 12.1521C11.9439 12.3627 11.7936 12.6259 11.7192 12.9143L10.4009 18.0268C10.3764 18.1143 10.3239 18.1915 10.2514 18.2464C10.179 18.3014 10.0905 18.3311 9.99961 18.3311C9.90868 18.3311 9.82025 18.3014 9.7478 18.2464C9.67535 18.1915 9.62287 18.1143 9.59836 18.0268L8.28086 12.9143Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M16.668 2.5V5.83333"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M18.3333 4.16406H15"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M3.33203 14.1641V15.8307"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M4.16667 15H2.5"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        AI Landscape Generations
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        1 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        2 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        5 per month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        10 per month
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={14}
                          height={17}
                          viewBox="0 0 14 17"
                          fill="none"
                        >
                          <path
                            d="M12.4987 15.832L6.66536 12.4987L0.832031 15.832V2.4987C0.832031 2.05667 1.00763 1.63275 1.32019 1.32019C1.63275 1.00763 2.05667 0.832031 2.4987 0.832031H10.832C11.2741 0.832031 11.698 1.00763 12.0105 1.32019C12.3231 1.63275 12.4987 2.05667 12.4987 2.4987V15.832Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Plants Saved
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Up to 5
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Up to 25
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Unlimited
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Unlimited
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M8.55859 17.5C8.70488 17.7533 8.91527 17.9637 9.16863 18.11C9.42199 18.2563 9.70938 18.3333 10.0019 18.3333C10.2945 18.3333 10.5819 18.2563 10.8352 18.11C11.0886 17.9637 11.299 17.7533 11.4453 17.5"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M2.71772 12.7691C2.60886 12.8884 2.53702 13.0368 2.51094 13.1962C2.48486 13.3556 2.50566 13.5191 2.57081 13.6669C2.63597 13.8147 2.74267 13.9404 2.87794 14.0286C3.0132 14.1169 3.17121 14.1639 3.33272 14.1641H16.6661C16.8276 14.1641 16.9856 14.1172 17.1209 14.0292C17.2563 13.9411 17.3631 13.8155 17.4285 13.6678C17.4938 13.5201 17.5148 13.3566 17.4889 13.1972C17.4631 13.0378 17.3914 12.8893 17.2827 12.7699C16.1744 11.6274 14.9994 10.4132 14.9994 6.66406C14.9994 5.33798 14.4726 4.06621 13.5349 3.12853C12.5972 2.19085 11.3255 1.66406 9.99939 1.66406C8.67331 1.66406 7.40154 2.19085 6.46386 3.12853C5.52618 4.06621 4.99939 5.33798 4.99939 6.66406C4.99939 10.4132 3.82356 11.6274 2.71772 12.7691Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Basic Care Reminders
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                        >
                          <path
                            d="M14.168 14.1667H3.33464C2.89261 14.1667 2.46868 13.9911 2.15612 13.6785C1.84356 13.366 1.66797 12.942 1.66797 12.5V4.16667C1.66797 2.91667 2.5013 2.5 2.5013 2.5"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M18.3333 12.5V4.16667C18.3333 3.72464 18.1577 3.30072 17.8452 2.98816C17.5326 2.67559 17.1087 2.5 16.6667 2.5H7.5"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.66797 17.5H13.3346"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 14.1641V17.4974"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M1.66797 1.66406L18.3346 18.3307"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Ad-Free Experience
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={18}
                          height={18}
                          viewBox="0 0 18 18"
                          fill="none"
                        >
                          <path
                            d="M5.7487 15.0052C7.33918 15.8211 9.16877 16.0421 10.9078 15.6284C12.6468 15.2147 14.1808 14.1934 15.2335 12.7487C16.2862 11.304 16.7882 9.53084 16.6492 7.74871C16.5102 5.96659 15.7392 4.29272 14.4752 3.02874C13.2112 1.76476 11.5374 0.99379 9.75523 0.854761C7.97311 0.715732 6.19992 1.21779 4.75521 2.27045C3.3105 3.32312 2.28927 4.85717 1.87555 6.59617C1.46183 8.33518 1.68282 10.1648 2.4987 11.7552L0.832031 16.6719L5.7487 15.0052Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        AI Care Assistant
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={24}
                          height={20}
                          viewBox="0 0 24 20"
                          fill="none"
                        >
                          <path
                            d="M19 2.5H5C3.89543 2.5 3 3.24619 3 4.16667V15.8333C3 16.7538 3.89543 17.5 5 17.5H19C20.1046 17.5 21 16.7538 21 15.8333V4.16667C21 3.24619 20.1046 2.5 19 2.5Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M9 9.16927C10.1046 9.16927 11 8.42308 11 7.5026C11 6.58213 10.1046 5.83594 9 5.83594C7.89543 5.83594 7 6.58213 7 7.5026C7 8.42308 7.89543 9.16927 9 9.16927Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M21 12.4971L17.914 9.92548C17.5389 9.61303 17.0303 9.4375 16.5 9.4375C15.9697 9.4375 15.4611 9.61303 15.086 9.92548L6 17.4971"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        &gt;HD Renders
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={17}
                          height={17}
                          viewBox="0 0 17 17"
                          fill="none"
                        >
                          <path
                            d="M0.832031 9.9987H3.33203C3.77406 9.9987 4.19798 10.1743 4.51054 10.4869C4.8231 10.7994 4.9987 11.2233 4.9987 11.6654V14.1654C4.9987 14.6074 4.8231 15.0313 4.51054 15.3439C4.19798 15.6564 3.77406 15.832 3.33203 15.832H2.4987C2.05667 15.832 1.63275 15.6564 1.32019 15.3439C1.00763 15.0313 0.832031 14.6074 0.832031 14.1654V8.33203C0.832031 6.34291 1.62221 4.43525 3.02873 3.02873C4.43525 1.62221 6.34291 0.832031 8.33203 0.832031C10.3212 0.832031 12.2288 1.62221 13.6353 3.02873C15.0419 4.43525 15.832 6.34291 15.832 8.33203V14.1654C15.832 14.6074 15.6564 15.0313 15.3439 15.3439C15.0313 15.6564 14.6074 15.832 14.1654 15.832H13.332C12.89 15.832 12.4661 15.6564 12.1535 15.3439C11.841 15.0313 11.6654 14.6074 11.6654 14.1654V11.6654C11.6654 11.2233 11.841 10.7994 12.1535 10.4869C12.4661 10.1743 12.89 9.9987 13.332 9.9987H15.832"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Priority Suppor
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={19}
                          height={20}
                          viewBox="0 0 19 20"
                          fill="none"
                        >
                          <path
                            d="M11.8763 1.66406H4.7513C4.33138 1.66406 3.92865 1.83966 3.63172 2.15222C3.33478 2.46478 3.16797 2.8887 3.16797 3.33073V16.6641C3.16797 17.1061 3.33478 17.53 3.63172 17.8426C3.92865 18.1551 4.33138 18.3307 4.7513 18.3307H14.2513C14.6712 18.3307 15.074 18.1551 15.3709 17.8426C15.6678 17.53 15.8346 17.1061 15.8346 16.6641V5.83073L11.8763 1.66406Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M11.082 1.66406V4.9974C11.082 5.43942 11.2488 5.86335 11.5458 6.17591C11.8427 6.48847 12.2454 6.66406 12.6654 6.66406H15.832"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M7.91536 7.5H6.33203"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.6654 10.8359H6.33203"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.6654 14.1641H6.33203"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>{" "}
                        PDF Garden Plan Export
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={17}
                          height={19}
                          viewBox="0 0 17 19"
                          fill="none"
                        >
                          <path
                            d="M1.66821 10.8342C1.51051 10.8347 1.3559 10.7905 1.22233 10.7067C1.08877 10.6228 0.981735 10.5028 0.913665 10.3606C0.845595 10.2183 0.819284 10.0597 0.837789 9.90308C0.856295 9.74648 0.918857 9.59833 1.01821 9.47587L9.26821 0.975868C9.33009 0.904436 9.41442 0.856165 9.50736 0.838979C9.60029 0.821793 9.69631 0.836712 9.77965 0.881288C9.86299 0.925865 9.92869 0.997449 9.96599 1.08429C10.0033 1.17113 10.0099 1.26808 9.98487 1.3592L8.38487 6.37587C8.33769 6.50214 8.32185 6.63797 8.3387 6.77171C8.35555 6.90545 8.40459 7.0331 8.48161 7.14372C8.55864 7.25434 8.66135 7.34463 8.78094 7.40684C8.90052 7.46904 9.03341 7.50131 9.16821 7.50087H15.0015C15.1592 7.50033 15.3138 7.54455 15.4474 7.62839C15.581 7.71222 15.688 7.83224 15.7561 7.97449C15.8242 8.11674 15.8505 8.27538 15.832 8.43199C15.8135 8.58859 15.7509 8.73674 15.6515 8.8592L7.40154 17.3592C7.33965 17.4306 7.25532 17.4789 7.16239 17.4961C7.06945 17.5133 6.97344 17.4984 6.8901 17.4538C6.80676 17.4092 6.74105 17.3376 6.70376 17.2508C6.66647 17.1639 6.65981 17.067 6.68487 16.9759L8.28487 11.9592C8.33205 11.8329 8.3479 11.6971 8.33105 11.5634C8.3142 11.4296 8.26516 11.302 8.18813 11.1913C8.11111 11.0807 8.0084 10.9904 7.88881 10.9282C7.76923 10.866 7.63634 10.8338 7.50154 10.8342H1.66821Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Priority Generation
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width={19}
                          height={20}
                          viewBox="0 0 19 20"
                          fill="none"
                        >
                          <path
                            d="M10.6888 5.83333C10.9074 5.83333 11.0846 5.64679 11.0846 5.41667C11.0846 5.18655 10.9074 5 10.6888 5C10.4702 5 10.293 5.18655 10.293 5.41667C10.293 5.64679 10.4702 5.83333 10.6888 5.83333Z"
                            fill="#00AE54"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M13.8529 9.16927C14.0715 9.16927 14.2487 8.98272 14.2487 8.7526C14.2487 8.52249 14.0715 8.33594 13.8529 8.33594C13.6343 8.33594 13.457 8.52249 13.457 8.7526C13.457 8.98272 13.6343 9.16927 13.8529 9.16927Z"
                            fill="#00AE54"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.72786 6.66927C6.94648 6.66927 7.1237 6.48272 7.1237 6.2526C7.1237 6.02249 6.94648 5.83594 6.72786 5.83594C6.50925 5.83594 6.33203 6.02249 6.33203 6.2526C6.33203 6.48272 6.50925 6.66927 6.72786 6.66927Z"
                            fill="#00AE54"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.14583 10.8333C5.36445 10.8333 5.54167 10.6468 5.54167 10.4167C5.54167 10.1865 5.36445 10 5.14583 10C4.92722 10 4.75 10.1865 4.75 10.4167C4.75 10.6468 4.92722 10.8333 5.14583 10.8333Z"
                            fill="#00AE54"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M9.4987 1.66406C5.14453 1.66406 1.58203 5.41406 1.58203 9.9974C1.58203 14.5807 5.14453 18.3307 9.4987 18.3307C10.2318 18.3307 10.8034 17.7091 10.8034 16.9241C10.8034 16.5599 10.6609 16.2282 10.4574 15.9866C10.2278 15.7457 10.1107 15.4432 10.1107 15.0491C10.1077 14.8657 10.1398 14.6835 10.2051 14.5134C10.2704 14.3433 10.3675 14.1889 10.4907 14.0591C10.614 13.9294 10.7607 13.8272 10.9223 13.7584C11.0839 13.6897 11.2569 13.6559 11.4312 13.6591H13.0113C15.4267 13.6591 17.409 11.5732 17.409 9.03073C17.3877 5.0074 13.822 1.66406 9.4987 1.66406Z"
                            stroke="#00AE54"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Premium Styles and Themes
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        No
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Yes
                      </td>
                    </tr>
                    <tr className=" py-4">
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        {" "}
                        Price
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        Free{" "}
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        ₹99/month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        ₹199/month
                      </td>
                      <td className=" py-4 border  border-gray-300 text-center  p-4">
                        ₹299/month
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
        <section className="plan-guidance">
          <div className="pricing-container">
            <div className="plan-guidance-inner">
              <p className="sub-heading">
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M11.5156 3.8457C11.6454 3.34691 12.3546 3.34692 12.4844 3.8457L13.8457 9.08008C13.9826 9.60623 14.3938 10.0174 14.9199 10.1543L20.1543 11.5156C20.6531 11.6454 20.6531 12.3546 20.1543 12.4844L14.9199 13.8457C14.3938 13.9826 13.9826 14.3938 13.8457 14.9199L12.4844 20.1543C12.3546 20.6531 11.6454 20.6531 11.5156 20.1543L10.1543 14.9199C10.0174 14.3938 9.60623 13.9826 9.08008 13.8457L3.8457 12.4844C3.34691 12.3546 3.34692 11.6454 3.8457 11.5156L9.08008 10.1543C9.60623 10.0174 10.0174 9.60623 10.1543 9.08008L11.5156 3.8457Z"
                    stroke="#00AE54"
                  />
                  <path
                    d="M17 5H19M19 5H21M19 5V3M19 5V7"
                    stroke="#00AE54"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={5} cy={19} r="1.5" stroke="#00AE54" />
                </svg>
                PLAN GUIDANCE
              </p>
              <h2>Not Sure Which Plan Is Right for You?</h2>
              <p className="guidance-text">Here is a simple way to think about it.</p>
            </div>
            <div className="plan-guidance-cards">
              <div className="inner-cards">
                <div className="top-content">
                  <p>Choose Free if</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={45}
                    height={45}
                    viewBox="0 0 45 45"
                    fill="none"
                  >
                    <rect width={45} height={45} rx="22.5" fill="white" />
                    <path
                      d="M31.7627 12.7627C32.4461 12.0793 33.5539 12.0793 34.2373 12.7627C34.9204 13.4461 34.9206 14.554 34.2373 15.2373L23.2373 26.2373H23.2363C22.8954 26.579 22.4483 26.7499 22 26.75C21.6076 26.75 21.2157 26.6191 20.8955 26.3574L20.7627 26.2373L15.7627 21.2373C15.0793 20.5539 15.0793 19.4461 15.7627 18.7627C16.445 18.0795 17.555 18.0795 18.2373 18.7627L21.8232 22.3477L22 22.5244L22.1768 22.3477L31.7627 12.7627Z"
                      fill="#01AF55"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M32 22C31.447 22 31 22.448 31 23V30C31 31.103 30.103 32 29 32H15C13.897 32 13 31.103 13 30V16C13 14.897 13.897 14 15 14H26C26.553 14 27 13.552 27 13C27 12.448 26.553 12 26 12H15C12.8 12 11 13.8 11 16V30C11 32.2 12.8 34 15 34H29C31.2 34 33 32.2 33 30V23C33 22.448 32.553 22 32 22Z"
                      fill="#01AF55"
                    />
                  </svg>
                </div>
                <div className="inner-content">
                  <p>
                    You are just starting your gardening journey and want to explore
                    what Gardenova can do. The free plan gives you everything you need
                    to get started, no payment details required, no time limit, and no
                    pressure to upgrade until you are ready.
                  </p>
                </div>
              </div>
              <div className="inner-cards">
                <div className="top-content">
                  <p>Choose Starter if</p>
                  <svg
                    width={45}
                    height={45}
                    viewBox="0 0 45 45"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={45} height={45} rx="22.5" fill="white" />
                    <path
                      d="M35.1251 25.0243H33.9846V18.5036C33.9846 13.8144 30.1696 10 25.4796 10H20.5263C15.8363 10 12.0212 13.8144 12.0212 18.5036V25.0243H10.8808C10.396 25.0243 10 25.4202 10 25.9049V27.0302C10 27.5149 10.3959 27.9108 10.8808 27.9108H11.8827L14.0402 35.2556C14.1706 35.6953 14.5804 36 15.0363 36H30.9637C31.4185 36 31.8294 35.693 31.9598 35.2556L34.1173 27.9108H35.1192C35.604 27.9108 36 27.515 36 27.0302V25.9049C36 25.4202 35.6041 25.0243 35.1192 25.0243H35.1251ZM12.6017 18.5068C12.6017 14.1397 16.1594 10.5826 20.5273 10.5826H25.4806C29.8485 10.5826 33.4061 14.1397 33.4061 18.5068V25.0276H23.2782V22.0293C23.3255 22.0385 23.3694 22.0443 23.4167 22.0443L23.7156 22.0535C23.9961 22.0627 24.2836 22.065 24.5756 22.065C25.6249 22.065 26.7331 22.0004 27.6992 21.69C28.1782 21.5365 28.5765 21.3379 28.9227 21.0875C28.9377 21.0783 28.9458 21.0702 28.9585 21.0609C28.9643 21.0609 28.9701 21.0517 28.9735 21.0459C28.9793 21.0459 28.9828 21.0402 28.9885 21.0344C29.4087 20.6951 29.7123 20.2807 29.9166 19.7672C29.9166 19.7614 29.9224 19.7521 29.9258 19.7464C30.2421 18.9281 30.2364 18.0383 30.2329 17.1819V16.7387C30.2329 16.3902 29.9201 16.1062 29.5172 16.0947C27.9808 16.0508 26.4974 16.0439 25.2208 16.4548C24.7452 16.6118 24.3285 16.8184 23.9857 17.0722V17.078H23.9799C23.5401 17.4266 23.2261 17.8582 23.0161 18.3926C23.0161 18.3983 23.0161 18.4076 23.0103 18.4133C23.0103 18.4076 23.0045 18.3983 23.0045 18.3926C22.7979 17.8582 22.4816 17.4266 22.0406 17.078H22.0314C21.6921 16.8206 21.2753 16.6141 20.8078 16.4606C20.8078 16.4606 20.7847 16.4513 20.7778 16.4513C19.5185 16.0462 18.0328 16.052 16.4989 16.097C16.0937 16.1086 15.7832 16.3925 15.7832 16.741V17.1842C15.7832 18.0406 15.7739 18.9339 16.0902 19.7487C16.0902 19.7545 16.096 19.7637 16.0995 19.7695C16.3003 20.2808 16.6051 20.6916 17.0275 21.0367C17.0333 21.0425 17.0391 21.0483 17.0483 21.054L17.0691 21.0748C17.0691 21.0748 17.0806 21.084 17.0899 21.0898C17.4327 21.3414 17.8321 21.5422 18.3135 21.6923C19.2796 22.0028 20.3878 22.0674 21.437 22.0674C21.7325 22.0674 22.0222 22.0674 22.297 22.0558L22.5925 22.0466C22.634 22.0466 22.6698 22.0466 22.7044 22.0351V25.0313L12.6016 25.0301L12.6017 18.5068ZM29.3869 19.5178C29.3869 19.5178 29.3811 19.5328 29.3777 19.5409C29.2091 19.9726 28.9552 20.3211 28.6066 20.5981C28.5858 20.6154 28.5627 20.6304 28.5419 20.6454C28.258 20.8439 27.9301 21.0055 27.5284 21.1359C26.3845 21.5018 24.9728 21.4995 23.74 21.4695L23.441 21.4602C23.3903 21.4602 23.3464 21.4452 23.3164 21.4245C23.3106 21.4245 23.3106 21.4187 23.3071 21.4152V21.3922V20.9132C23.3071 20.627 23.3071 20.3373 23.2956 20.0476V20.036C23.3221 19.4394 23.4053 18.9789 23.553 18.5945C23.7215 18.1571 23.979 17.8086 24.3356 17.5247C24.353 17.5073 24.368 17.4889 24.3795 17.4681L24.3968 17.4796C24.6773 17.2846 25.0109 17.1195 25.4103 16.9891C26.5831 16.614 28.0133 16.6233 29.4966 16.6636C29.5913 16.6636 29.6478 16.711 29.6536 16.726V17.1749C29.6536 17.9759 29.6594 18.8034 29.3904 19.5155L29.3869 19.5178ZM22.7264 20.9155V21.4002C22.7264 21.4002 22.7172 21.4152 22.6999 21.4268C22.6676 21.4499 22.6226 21.4649 22.5729 21.4649L22.2774 21.4741C21.0423 21.5041 19.6294 21.5064 18.4866 21.1406C18.0849 21.0101 17.7571 20.8486 17.4731 20.65C17.45 20.635 17.4258 20.62 17.4085 20.6027C17.0564 20.3188 16.8025 19.9737 16.6339 19.5421C16.6339 19.5363 16.6339 19.5328 16.6282 19.5271C16.3592 18.8115 16.3627 17.9851 16.365 17.1807V16.7341C16.3707 16.7168 16.4273 16.6718 16.522 16.6695C18.0053 16.6256 19.4355 16.6187 20.621 17.0007C21.0077 17.1276 21.339 17.2904 21.6194 17.4854L21.6368 17.4739C21.6483 17.4947 21.6633 17.512 21.6806 17.5304C22.0385 17.8143 22.2947 18.1629 22.4633 18.6003C22.6145 18.9927 22.6964 19.4602 22.723 20.0776C22.7322 20.3615 22.7322 20.6454 22.7322 20.9201L22.7264 20.9155ZM31.4082 35.0939C31.3493 35.289 31.1692 35.4252 30.9649 35.4252L15.0397 35.424C14.8388 35.424 14.6553 35.2878 14.5964 35.0928L13.1627 30.2236L32.8406 30.2248L31.4069 35.0939H31.4082ZM33.0104 29.6486L12.9977 29.6475L12.4863 27.9128L33.5206 27.914L33.0092 29.6486H33.0104ZM35.4276 27.0334C35.4276 27.2019 35.2914 27.338 35.1228 27.338H10.882C10.7135 27.338 10.5773 27.2019 10.5773 27.0334V25.9081C10.5773 25.7396 10.7135 25.6034 10.882 25.6034H35.1252C35.2937 25.6034 35.4299 25.7396 35.4299 25.9081V27.0334H35.4276Z"
                      fill="#01AF55"
                      stroke="#01AF55"
                      strokeWidth="0.8"
                    />
                  </svg>
                </div>
                <div className="inner-content">
                  <p>
                    You have a growing plant collection and want more diagnosis scans,
                    more saves, and a clean, ad-free experience. At ₹99 per month it is
                    less than the cost of a single new plant and gives you everything
                    you need to care for the ones you already have.
                  </p>
                </div>
              </div>
              <div className="inner-cards">
                <div className="top-content">
                  <p>Choose Plus if</p>
                  <svg
                    width={45}
                    height={45}
                    viewBox="0 0 45 45"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={45} height={45} rx="22.5" fill="white" />
                    <path
                      d="M36.4018 33.3443L33.1244 30.0668C33.0459 29.9883 32.9528 29.9261 32.8503 29.8836C32.7478 29.8411 32.638 29.8193 32.527 29.8193C32.416 29.8193 32.3062 29.8411 32.2037 29.8836C32.1012 29.9261 32.008 29.9883 31.9296 30.0668L30.2364 28.3703C30.0967 28.2314 30.0105 28.0477 29.993 27.8514C29.9755 27.6552 30.0278 27.4591 30.1407 27.2977C31.3589 25.5544 32.0768 23.5111 32.2166 21.3891C32.3565 19.267 31.9129 17.1472 30.9341 15.2592C30.8472 15.0881 30.7212 14.9399 30.5663 14.8267C30.4113 14.7135 30.2318 14.6386 30.0424 14.608C29.8529 14.5773 29.659 14.5919 29.4762 14.6505C29.2935 14.709 29.1272 14.8099 28.9909 14.945L28.9827 14.9531C28.7993 15.1402 28.6804 15.3811 28.6436 15.6405C28.6067 15.8999 28.6537 16.1643 28.7777 16.3951C29.787 18.3413 30.0668 20.5843 29.5665 22.7188C29.0662 24.8532 27.8188 26.7383 26.0498 28.0332C24.2807 29.3282 22.1068 29.9475 19.921 29.7793C17.7351 29.6111 15.6815 28.6665 14.1314 27.1161C12.5814 25.5658 11.637 23.5121 11.4692 21.3262C11.3013 19.1403 11.921 16.9665 13.2162 15.1976C14.5114 13.4288 16.3967 12.1817 18.5313 11.6818C20.6658 11.1818 22.9088 11.462 24.8548 12.4716C25.0855 12.5956 25.3497 12.6426 25.609 12.6059C25.8682 12.5692 26.109 12.4507 26.2962 12.2675L26.305 12.2588C26.4399 12.1237 26.5412 11.9588 26.6005 11.7774C26.6599 11.596 26.6756 11.4031 26.6466 11.2144C26.6175 11.0257 26.5444 10.8466 26.4332 10.6914C26.322 10.5362 26.1758 10.4094 26.0065 10.3213C24.1781 9.36607 22.1284 8.91462 20.0679 9.01331C18.0074 9.112 16.0102 9.75726 14.2815 10.8829C12.5527 12.0084 11.1547 13.5738 10.2308 15.4183C9.30699 17.2627 8.89063 19.3198 9.02451 21.3784C9.15839 23.4369 9.83767 25.4227 10.9926 27.132C12.1476 28.8412 13.7366 30.2124 15.5966 31.1046C17.4566 31.9968 19.5205 32.3779 21.5764 32.2089C23.6324 32.0399 25.6063 31.3267 27.2956 30.1427C27.457 30.0298 27.6532 29.9775 27.8494 29.9951C28.0456 30.0126 28.2294 30.0988 28.3683 30.2385L30.0648 31.9316C29.9863 32.0101 29.924 32.1032 29.8816 32.2057C29.8391 32.3082 29.8172 32.4181 29.8172 32.529C29.8172 32.64 29.8391 32.7499 29.8816 32.8524C29.924 32.9549 29.9863 33.048 30.0648 33.1264L33.2763 36.3379C34.1385 37.2002 35.5982 37.2486 36.4392 36.3656C36.8284 35.9567 37.0424 35.4118 37.0354 34.8473C37.0284 34.2828 36.801 33.7434 36.4018 33.3443Z"
                      fill="#01AF55"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M20.6239 13.5469C19.2242 13.5469 17.856 13.9619 16.6921 14.7396C15.5283 15.5172 14.6212 16.6225 14.0856 17.9156C13.5499 19.2088 13.4098 20.6318 13.6829 22.0046C13.9559 23.3774 14.6299 24.6384 15.6197 25.6281C16.6094 26.6179 17.8704 27.2919 19.2433 27.565C20.6161 27.838 22.039 27.6979 23.3322 27.1623C24.6253 26.6266 25.7306 25.7195 26.5083 24.5557C27.2859 23.3919 27.701 22.0236 27.701 20.6239C27.6974 18.7481 26.9507 16.95 25.6242 15.6236C24.2978 14.2972 22.4998 13.5504 20.6239 13.5469ZM25.9798 20.624C25.9798 21.0057 25.8282 21.3717 25.5583 21.6416C25.2884 21.9115 24.9224 22.0631 24.5407 22.0631H22.0631V24.5406C22.0626 24.922 21.9107 25.2875 21.6409 25.557C21.3711 25.8265 21.0053 25.9779 20.6239 25.9779C20.2426 25.9779 19.8768 25.8265 19.607 25.557C19.3371 25.2875 19.1853 24.922 19.1848 24.5406V22.0631H16.7072C16.5182 22.0631 16.331 22.0259 16.1564 21.9536C15.9818 21.8813 15.8232 21.7753 15.6895 21.6416C15.5559 21.508 15.4499 21.3493 15.3776 21.1747C15.3053 21.0001 15.268 20.813 15.268 20.624C15.268 20.435 15.3053 20.2479 15.3776 20.0733C15.4499 19.8987 15.5559 19.74 15.6895 19.6064C15.8232 19.4728 15.9818 19.3667 16.1564 19.2944C16.331 19.2221 16.5182 19.1849 16.7072 19.1849H19.1848V16.7073C19.1846 16.5181 19.2216 16.3308 19.2938 16.156C19.3661 15.9812 19.472 15.8223 19.6057 15.6885C19.7393 15.5546 19.8981 15.4485 20.0728 15.376C20.2475 15.3036 20.4348 15.2663 20.6239 15.2663C20.8131 15.2663 21.0004 15.3036 21.1751 15.376C21.3498 15.4485 21.5085 15.5546 21.6422 15.6885C21.7758 15.8223 21.8818 15.9812 21.954 16.156C22.0262 16.3308 22.0633 16.5181 22.0631 16.7073V19.1849H24.5407C24.9224 19.1849 25.2884 19.3365 25.5583 19.6064C25.8282 19.8763 25.9798 20.2423 25.9798 20.624Z"
                      fill="#01AF55"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>
                <div className="inner-content">
                  <p>
                    You are a dedicated plant lover who wants the full Gardenova
                    experience. Unlimited plant saves, an AI care assistant that manages
                    your entire collection, HD renders for your garden plans, and
                    priority support when you need it. This is the plan most of our beta
                    gardeners chose
                  </p>
                </div>
              </div>
              <div className="inner-cards">
                <div className="top-content">
                  <p>Choose Pro if</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={45}
                    height={45}
                    viewBox="0 0 45 45"
                    fill="none"
                  >
                    <rect width={45} height={45} rx="22.5" fill="white" />
                    <path
                      d="M8.04389 21.4723C8.02473 21.4232 8.00983 21.3731 8.0038 21.3212C8.00345 21.3183 8.0038 21.3154 8.00345 21.3126C7.99777 21.2632 7.99954 21.2138 8.00558 21.164C8.00735 21.1503 8.00948 21.1374 8.01231 21.1237C8.02118 21.0757 8.03466 21.0285 8.05453 20.9831C8.0563 20.9795 8.0563 20.9755 8.05808 20.9722C8.05843 20.9715 8.05914 20.9708 8.05949 20.9701C8.07829 20.9308 8.10029 20.8929 8.12725 20.8572L14.6389 12.2466C14.6435 12.2405 14.6495 12.2361 14.6545 12.2304C14.6556 12.2293 14.657 12.2282 14.658 12.2268C14.6811 12.1986 14.7063 12.1723 14.7347 12.1485C14.74 12.1438 14.7446 12.1388 14.7506 12.1345C14.7552 12.1309 14.7606 12.1283 14.7655 12.1247C14.7879 12.1082 14.8109 12.0923 14.8361 12.0786C14.8375 12.0779 14.8386 12.0768 14.84 12.0761C14.8475 12.0721 14.8542 12.0671 14.8624 12.0631C14.8698 12.0595 14.878 12.058 14.8854 12.0548C14.8975 12.0494 14.9081 12.0422 14.9212 12.0375C14.9351 12.0324 14.9493 12.0306 14.9635 12.0267C14.978 12.0224 14.9922 12.0187 15.0067 12.0155C15.039 12.0087 15.0706 12.005 15.1025 12.0036C15.1093 12.0032 15.1156 12.0011 15.1224 12.0011C15.1256 12.0011 15.1288 12 15.1316 12H22.4988C22.4992 12 22.4995 12 22.4999 12C22.5003 12 22.5006 12 22.501 12H29.8686C29.8717 12 29.8746 12.0011 29.8771 12.0011C29.8941 12.0011 29.9101 12.0036 29.9267 12.005C29.9448 12.0065 29.9629 12.009 29.9806 12.0123C30.0041 12.0169 30.0271 12.0227 30.0498 12.0299C30.0594 12.0328 30.0693 12.0339 30.0785 12.0375C30.0856 12.04 30.0913 12.0443 30.0981 12.0469C30.1105 12.0519 30.1232 12.0562 30.1349 12.062C30.1449 12.0671 30.1541 12.0732 30.164 12.0786C30.1789 12.0869 30.1942 12.0952 30.2084 12.1045C30.2211 12.1132 30.2339 12.1226 30.246 12.1323C30.2548 12.1392 30.2637 12.1464 30.2722 12.1539C30.2822 12.1629 30.2924 12.172 30.3017 12.1813C30.3162 12.1961 30.3293 12.2116 30.3425 12.2275C30.3481 12.2343 30.3549 12.239 30.3602 12.2459L36.8729 20.8572C36.8999 20.8929 36.9222 20.9308 36.9407 20.9701C36.941 20.9708 36.9417 20.9715 36.9421 20.9722C36.9439 20.9758 36.9439 20.9798 36.9456 20.9831C36.9658 21.0285 36.979 21.0757 36.9878 21.1237C36.9907 21.1374 36.9928 21.1503 36.9946 21.164C37.0006 21.2138 37.002 21.2632 36.9967 21.3126C36.9963 21.3154 36.9967 21.3183 36.9963 21.3212C36.99 21.3731 36.9751 21.4232 36.9563 21.4723C36.9517 21.4845 36.9463 21.4961 36.9407 21.508C36.9211 21.5505 36.8974 21.5909 36.8683 21.6287C36.8651 21.633 36.8633 21.6385 36.8601 21.6428L22.9795 38.7707C22.9742 38.7772 22.9678 38.7815 22.9621 38.7877C22.9607 38.7891 22.9589 38.7905 22.9575 38.7924C22.9373 38.8143 22.9185 38.8371 22.8947 38.8565C22.8926 38.858 22.8901 38.8587 22.888 38.8601C22.8865 38.8612 22.8851 38.863 22.8837 38.8644C22.8823 38.8659 22.8812 38.8673 22.8795 38.8684C22.8677 38.8778 22.8543 38.8839 22.8419 38.8922C22.827 38.9023 22.8121 38.9113 22.7964 38.92C22.7734 38.9329 22.7496 38.9441 22.7248 38.9539C22.7131 38.9589 22.7017 38.9636 22.689 38.9676C22.6886 38.9676 22.6879 38.9679 22.6872 38.9683C22.6758 38.9719 22.6648 38.9758 22.6528 38.9787C22.6028 38.9917 22.5524 39 22.501 39C22.5006 39 22.5003 39 22.4999 39C22.4995 39 22.4992 39 22.4992 39C22.4992 39 22.4988 39 22.4985 39C22.4375 39 22.3775 38.9874 22.319 38.9694C22.3165 38.969 22.314 38.969 22.3119 38.9683C22.3062 38.9665 22.3002 38.9668 22.2945 38.965C22.2885 38.9629 22.2832 38.9589 22.2775 38.9557C22.2182 38.9326 22.1622 38.9019 22.1111 38.8601C22.109 38.8587 22.1062 38.8583 22.1044 38.8565C22.0913 38.8457 22.0813 38.8324 22.0693 38.8205C22.0597 38.8107 22.0498 38.8014 22.0405 38.7909C22.0338 38.7833 22.026 38.7783 22.0196 38.7704L8.14037 21.6428C8.13682 21.6385 8.13505 21.633 8.13221 21.6287C8.10312 21.5912 8.07936 21.5505 8.05985 21.508C8.05382 21.4961 8.0485 21.4842 8.04389 21.4723ZM9.87957 20.6107H13.17L14.1015 15.0279L9.87957 20.6107ZM17.6998 21.8724H14.6942L20.5752 33.2781L17.6998 21.8724ZM17.2982 20.6107L15.348 15.1054L14.4292 20.6107H17.2982ZM16.0145 13.2618L18.3074 19.7343L21.4939 13.2618H16.0145ZM21.8898 15.2777L19.2645 20.6107H21.9139L21.8898 15.2777ZM21.9192 21.8724H18.9814L21.9724 33.7352L21.9192 21.8724ZM23.5038 13.2618L26.6917 19.7364L28.9853 13.2618H23.5038ZM29.6515 15.1061L27.7016 20.6107H30.5691L29.6515 15.1061ZM30.898 15.0272L31.8287 20.6107H35.1202L30.898 15.0272ZM35.0652 21.8724H31.7426C31.7234 21.8894 31.7035 21.9056 31.6826 21.92L25.8332 33.264L35.0652 21.8724ZM30.3056 21.8724H27.3L24.4246 33.2781L30.3056 21.8724ZM23.2108 33.0088L26.0184 21.8724H23.1607L23.2108 33.0088ZM23.1554 20.6107H25.7339L23.132 15.326L23.1554 20.6107ZM19.1669 33.264L13.3186 21.9222C13.298 21.9081 13.2828 21.8886 13.2647 21.8724H9.93491L19.1669 33.264Z"
                      fill="#01AF55"
                    />
                  </svg>
                </div>
                <div className="inner-content">
                  <p>
                    You want everything. The highest scan limits, the most landscape
                    generations, premium visual styles and themes, PDF export for your
                    garden plans, and priority generation so your AI plans are ready
                    faster. If you take your garden seriously, Pro gives you every tool
                    Gardenova has built.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="pricing-features">
          <div className="pricing-container">
            <div className="feature-content">
              <p>
                {" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M11.5156 3.8457C11.6454 3.34691 12.3546 3.34692 12.4844 3.8457L13.8457 9.08008C13.9826 9.60623 14.3938 10.0174 14.9199 10.1543L20.1543 11.5156C20.6531 11.6454 20.6531 12.3546 20.1543 12.4844L14.9199 13.8457C14.3938 13.9826 13.9826 14.3938 13.8457 14.9199L12.4844 20.1543C12.3546 20.6531 11.6454 20.6531 11.5156 20.1543L10.1543 14.9199C10.0174 14.3938 9.60623 13.9826 9.08008 13.8457L3.8457 12.4844C3.34691 12.3546 3.34692 11.6454 3.8457 11.5156L9.08008 10.1543C9.60623 10.0174 10.0174 9.60623 10.1543 9.08008L11.5156 3.8457Z"
                    stroke="#00AE54"
                  />
                  <path
                    d="M17 5H19M19 5H21M19 5V3M19 5V7"
                    stroke="#00AE54"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={5} cy={19} r="1.5" stroke="#00AE54" />
                </svg>
                FEATURE HIGHLIGHTS
              </p>
              <h2>
                What Every Feature Actually <br /> Means for Your Garden
              </h2>
            </div>
            <PricingFeaturesSlider className="pricing-features-slider">
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={84}
                    height={86}
                    viewBox="0 0 84 86"
                    fill="none"
                  >
                    <rect width={84} height="85.3486" rx={40} fill="#01AF55" />
                    <path
                      d="M49.604 51.4406C45.2441 51.4406 41.1451 49.7164 38.0621 46.5857C34.9791 43.4549 33.2812 39.2924 33.2812 34.8648C33.2812 30.4373 34.9791 26.2748 38.0621 23.144C41.1451 20.0132 45.2441 18.2891 49.604 18.2891C53.964 18.2891 58.063 20.0132 61.146 23.144C64.2289 26.2748 65.9268 30.4373 65.9268 34.8648C65.9268 39.2924 64.2289 43.4549 61.146 46.5857C58.063 49.7164 53.964 51.4406 49.604 51.4406ZM49.604 20.3051C45.9307 20.3051 42.2575 21.725 39.4611 24.5646C33.8683 30.2441 33.8683 39.4854 39.4611 45.1649C45.0539 50.8444 54.1541 50.8444 59.747 45.1649C65.3398 39.4855 65.3398 30.2442 59.747 24.5646C56.9505 21.725 53.2773 20.3051 49.604 20.3051Z"
                      fill="white"
                    />
                    <path
                      d="M24.2956 66.4081L18 60.0149L31.3087 46.5L37.6043 52.8932L24.2956 66.4081ZM20.7981 60.015L24.2956 63.5666L34.8062 52.8932L31.3087 49.3416L20.7981 60.015Z"
                      fill="white"
                    />
                    <path
                      d="M38.9581 46.5923L37.5586 45.1719L33.0663 49.7313L34.4658 51.1516L38.9581 46.5923Z"
                      fill="white"
                    />
                    <path
                      d="M33.2221 55.9476L28.3242 50.9766L26.9248 52.3969L31.8226 57.368L33.2221 55.9476Z"
                      fill="white"
                    />
                    <path
                      d="M49.1097 46.4723C42.8093 46.4723 37.6836 41.2671 37.6836 34.869C37.6836 28.4708 42.8093 23.2656 49.1097 23.2656V25.2748C44.2345 25.2748 40.2098 29.0446 39.7135 33.8644H44.0839L46.7633 29.1029L49.7311 36.1351L51.0087 33.8644H60.536V34.869C60.536 41.267 55.4102 46.4723 49.1097 46.4723ZM39.7135 35.8736C40.2098 40.6933 44.2345 44.4631 49.1097 44.4631C53.985 44.4631 58.0098 40.6933 58.506 35.8736H52.1569L49.4775 40.635L46.5098 33.6029L45.2321 35.8736H39.7135Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>Plant Diagnosis Scans</h4>
                <p>
                  Photograph any plant or leaf and our AI instantly identifies diseases,
                  pest infestations, nutrient deficiencies, and health issues — then
                  gives you a clear treatment plan. The more scans you have, the more
                  confidently you can catch and fix problems before they become serious.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      d="M58.8662 13.25C59.5743 13.25 60.1887 13.7402 60.3457 14.4307L61.3232 18.7295C61.7968 20.8112 63.4222 22.4366 65.5039 22.9102L69.8027 23.8877C70.493 24.0446 70.9832 24.6583 70.9834 25.3662C70.9834 26.0743 70.4931 26.6887 69.8027 26.8457L65.5039 27.8232C63.4222 28.2968 61.7968 29.9222 61.3232 32.0039L60.3457 36.3027C60.1887 36.9931 59.5743 37.4834 58.8662 37.4834C58.1583 37.4832 57.5446 36.993 57.3877 36.3027L56.4102 32.0039C55.9366 29.922 54.3105 28.2966 52.2285 27.8232L47.9307 26.8457C47.2403 26.6887 46.75 26.0743 46.75 25.3662C46.7502 24.6583 47.2404 24.0446 47.9307 23.8877L52.2285 22.9102C54.3104 22.4368 55.9366 20.8113 56.4102 18.7295L57.3877 14.4307C57.5446 13.7404 58.1583 13.2502 58.8662 13.25ZM58.6436 21.4004C57.8219 23.0102 56.5102 24.3219 54.9004 25.1436L54.4639 25.3662L54.9004 25.5889C56.5103 26.4105 57.8219 27.7231 58.6436 29.333L58.8662 29.7695L59.0889 29.333C59.9105 27.723 61.223 26.4105 62.833 25.5889L63.2695 25.3662L62.833 25.1436C61.2231 24.3219 59.9105 23.0104 59.0889 21.4004L58.8662 20.9639L58.6436 21.4004Z"
                      fill="white"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M48.4326 31.5469C45.7728 31.5469 43.5742 33.6985 43.5742 36.4052C43.5742 39.1119 45.7728 41.2635 48.4326 41.2635C51.0924 41.2635 53.2909 39.1119 53.2909 36.4052C53.2909 33.6985 51.0924 31.5469 48.4326 31.5469ZM47.0018 36.4052C47.0018 35.6563 47.6189 35.0066 48.4326 35.0066C49.2463 35.0066 49.8634 35.6563 49.8634 36.4052C49.8634 37.1541 49.2463 37.8038 48.4326 37.8038C47.6189 37.8038 47.0018 37.1541 47.0018 36.4052Z"
                      fill="white"
                    />
                    <path
                      d="M27.0664 23.8516H43.8545C43.69 24.3298 43.5996 24.8403 43.5996 25.3682C43.5996 25.896 43.69 26.4066 43.8545 26.8848H27.0664C24.9771 26.8849 23.2833 28.5787 23.2832 30.668V46.0254L23.5947 45.9463C31.2885 44.0001 39.0497 46.073 44.6738 50.875L44.8145 50.9951L44.9707 50.8955C48.6648 48.5319 53.0205 47.9433 57.04 48.9355L57.3496 49.0127V40.3799C57.8278 40.5444 58.3383 40.6347 58.8662 40.6348C59.3943 40.6348 59.9054 40.5445 60.3838 40.3799V51.0996H60.3828L60.3838 51.1055V58.9346C60.3838 62.6993 57.3312 65.752 53.5664 65.752H27.0664C23.3018 65.7518 20.25 62.6992 20.25 58.9346V30.668C20.2501 26.9034 23.3019 23.8517 27.0664 23.8516ZM48.8955 62.3887C45.4391 52.0246 34.5568 46.0828 23.9346 48.9941C23.8004 49.0309 23.6654 49.0478 23.5332 49.0479H23.2832V58.9346C23.2832 61.0239 24.977 62.7176 27.0664 62.7178H49.0049L48.8955 62.3887ZM57.3496 52.1816L57.1768 52.126C53.9388 51.0823 50.3748 51.3414 47.2998 53.0371L47.0293 53.1865L47.2305 53.4199C49.4382 55.9809 51.1339 59.0595 52.1123 62.5361L52.1641 62.7178H53.5664C55.6558 62.7178 57.3496 61.024 57.3496 58.9346V52.1816Z"
                      fill="white"
                      stroke="#01AF55"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>
                <h4>AI Landscape Generations</h4>
                <p>
                  This is Gardenova's AI Garden Vision feature. Photograph your space,
                  receive a complete personalized garden design plan with plant
                  placements, decor suggestions, layout visualization, and a full care
                  plan. Each generation produces a unique plan built around your
                  specific space and environment.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M19.9107 66.7827C18.6094 66.7827 17.3596 66.2573 16.4389 65.3259C15.5181 64.3895 15 63.1221 15 61.8022V51.8412C15 50.5189 15.5181 49.2514 16.4389 48.3201C17.3596 47.3863 18.6094 46.8608 19.9107 46.8608H25.6858C26.6213 46.6292 33.2431 44.9757 39.2391 42.9286C39.7081 42.7668 40.2286 42.6373 40.7786 42.5377C40.6534 42.3932 40.5699 42.2114 40.5429 42.0097C40.5331 41.9251 39.8063 36.4839 36.8107 32.5243C36.4793 32.091 36.5603 31.4635 36.99 31.1273C37.4221 30.7936 38.0384 30.8758 38.3674 31.3116C39.2612 32.4945 39.9732 33.7943 40.5355 35.0644V30.9231C40.5355 30.3728 40.975 29.927 41.5177 29.927C42.0603 29.927 42.4998 30.3728 42.4998 30.9231V35.0644C43.0621 33.7943 43.7741 32.4945 44.6679 31.3116C44.9969 30.8758 45.6132 30.7936 46.0453 31.1273C46.475 31.4635 46.5561 32.091 46.2246 32.5243C43.2291 36.4838 42.5022 41.925 42.4924 42.0097C42.4752 42.1268 42.4409 42.2364 42.3918 42.3335C44.2775 42.199 46.2811 42.3858 47.7518 42.9386C50.3938 43.9322 52.2451 45.3691 52.3212 47.827C52.3605 49.1717 51.9947 50.6609 50.9413 51.6694C49.9297 52.6381 48.2428 53.2407 45.4953 52.6431C44.5058 52.4289 43.6611 52.3293 42.9515 52.2994C44.4468 52.9518 46.2883 53.6989 47.9359 54.2243C49.2839 54.6552 50.4797 54.9689 51.1672 54.8469C51.5085 54.7822 51.8424 54.5207 52.2033 54.1671C52.6846 53.6939 53.1732 53.049 53.6593 52.2994C56.127 48.5167 58.5357 42.1739 59.8395 39.6641C60.8879 37.6445 62.0985 36.8227 63.7803 36.8227C66.2873 36.8227 68.0944 38.8498 67.9962 42.4632C67.898 46.1189 66.0294 52.0882 64.0062 56.2638C58.5847 67.4552 52.4882 69.761 47.6582 68.8048C43.155 67.9158 29.6037 66.5661 25.8592 66.7802C25.8396 66.7827 25.8224 66.7827 25.8028 66.7827L19.9107 66.7827ZM26.7861 48.6388V64.7682C31.6256 64.7782 43.7796 66.0083 48.0351 66.85C52.3148 67.6967 57.4417 65.2986 62.244 55.3852C64.1493 51.4556 65.9418 45.8501 66.0351 42.4088C66.094 40.2348 65.2886 38.8154 63.781 38.8154C62.8013 38.8154 62.19 39.418 61.5786 40.591C60.2576 43.141 57.8022 49.5632 55.3002 53.401C54.6004 54.4743 53.8883 55.3533 53.2009 55.9361C52.6312 56.4192 52.0591 56.708 51.514 56.8077C50.6326 56.967 49.0783 56.6782 47.3448 56.1253C43.6937 54.9599 39.1294 52.7386 39.1294 52.7386C38.9501 52.6539 38.8028 52.5145 38.7046 52.3402C38.5425 52.0538 38.5278 51.7101 38.6677 51.4113C38.7537 51.2295 38.8912 51.0801 39.0631 50.978C39.0631 50.978 41.1501 49.6582 45.9089 50.6966C47.7529 51.0975 48.9142 50.8734 49.5919 50.2235C50.2254 49.6158 50.3826 48.697 50.358 47.8876C50.3089 46.2315 48.8529 45.4771 47.0703 44.8072C45.0716 44.0551 41.9067 44.1224 39.8687 44.8171C34.5798 46.6225 28.8121 48.1267 26.7868 48.6397L26.7861 48.6388ZM20.8932 64.7905H24.8218V48.853H19.9111C19.1302 48.853 18.3814 49.1667 17.8264 49.7295C17.274 50.2898 16.9646 51.0493 16.9646 51.8412V61.8022C16.9646 62.5966 17.274 63.3537 17.8264 63.9164C18.1407 64.2327 18.5189 64.4718 18.9289 64.6187V57.8178C18.9289 57.2675 19.3684 56.8217 19.9111 56.8217C20.4537 56.8217 20.8932 57.2675 20.8932 57.8178V64.7905ZM55.1776 30.3003C54.9738 29.7898 55.2168 29.2096 55.7202 29.0029C56.2211 28.7962 56.7956 29.0427 56.9995 29.5508C57.7827 31.5131 58.2149 33.6572 58.2149 35.9033C58.2149 38.9862 57.3997 41.8799 55.978 44.3726C55.7055 44.8482 55.1039 45.0101 54.635 44.7337C54.166 44.4597 54.0064 43.8496 54.2789 43.374C55.5336 41.1751 56.2506 38.6226 56.2506 35.9031C56.2506 33.9208 55.8699 32.0311 55.1776 30.3003ZM28.7579 43.3743C29.0305 43.8499 28.8709 44.46 28.4019 44.7339C27.9329 45.0103 27.3314 44.8485 27.0588 44.3728C25.6372 41.8801 24.822 38.9864 24.822 35.9036C24.822 33.6574 25.2541 31.5133 26.0374 29.551C26.2412 29.043 26.8158 28.7965 27.3167 29.0032C27.82 29.2099 28.0631 29.7901 27.8593 30.3006C27.1669 32.0313 26.7863 33.9214 26.7863 35.9037C26.7863 38.623 27.5032 41.1752 28.7579 43.3743ZM56.7194 21.425C56.7194 21.425 56.9331 25.905 54.3574 28.5173C51.7792 31.1295 47.362 30.9153 47.362 30.9153C46.8635 30.888 46.4633 30.482 46.4363 29.9765C46.4363 29.9765 46.2251 25.4941 48.8008 22.8817C51.3765 20.2694 55.7937 20.4836 55.7937 20.4836C56.2946 20.5135 56.6924 20.917 56.7194 21.425ZM54.7453 22.4884C53.5692 22.5681 51.5485 22.9142 50.1882 24.2913C48.8303 25.6684 48.4891 27.7204 48.4105 28.9132C49.5866 28.8335 51.6074 28.4874 52.9677 27.1103C54.3255 25.7307 54.6668 23.6787 54.7453 22.4884ZM42.2009 15.254C42.2009 15.254 45.4763 18.2697 45.4763 21.965C45.4763 25.6581 42.2009 28.676 42.2009 28.676C41.8301 29.0147 41.2654 29.0147 40.8922 28.676C40.8922 28.676 37.6192 25.6578 37.6192 21.965C37.6192 18.2695 40.8922 15.254 40.8922 15.254C41.2654 14.9153 41.8301 14.9153 42.2009 15.254ZM41.5477 17.4205C40.7718 18.3195 39.5834 20.0153 39.5834 21.9652C39.5834 23.9151 40.7718 25.6084 41.5477 26.5074C42.3236 25.6084 43.512 23.9151 43.512 21.9652C43.512 20.0153 42.3236 18.3194 41.5477 17.4205ZM27.2426 20.4835C27.2426 20.4835 31.6598 20.2693 34.2355 22.8816C36.8112 25.4939 36.6 29.9764 36.6 29.9764C36.573 30.4819 36.1728 30.8878 35.6743 30.9152C35.6743 30.9152 31.2571 31.1294 28.6789 28.5171C26.1032 25.9048 26.3169 21.4249 26.3169 21.4249C26.3439 20.9169 26.7417 20.5134 27.2426 20.4835ZM28.2911 22.4881C28.3697 23.6785 28.711 25.7304 30.0688 27.11C31.4291 28.4872 33.4498 28.8333 34.6259 28.913C34.5474 27.7201 34.2061 25.6682 32.8483 24.2911C31.488 22.9139 29.4672 22.5678 28.2911 22.4881Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>Plants Saved</h4>
                <p>
                  Every plant you save to your Gardenova collection gets its own
                  individual care profile — with watering reminders, feeding schedules,
                  health tracking, and seasonal adjustments. More saved plants means
                  your entire garden, not just part of it, gets intelligent care
                  management.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M20.4429 47.721H19.3421C17.9247 47.721 16.567 47.1609 15.5636 46.1619C14.5626 45.1652 14 43.8111 14 42.3998V37.9276C14 36.514 14.5626 35.16 15.5636 34.1632C16.0443 33.6847 16.6091 33.3054 17.2203 33.043C17.3422 29.3647 18.8637 25.8626 21.486 23.2539C24.2213 20.5305 27.931 19 31.8002 19H51.1998C55.0669 19 58.7765 20.5304 61.514 23.2539C64.1341 25.8627 65.6557 29.3644 65.7774 33.043C66.3909 33.3054 66.9535 33.6847 67.4341 34.1632C68.4374 35.16 69 36.514 69 37.9276V42.3998C69 43.8111 68.4374 45.1651 67.4341 46.1619C66.9557 46.6404 66.3954 47.0153 65.7863 47.28V52.0873C65.7863 55.5517 64.4021 58.8748 61.9437 61.3249C59.483 63.7748 56.1434 65.1531 52.6637 65.1531H48.3891C48.223 65.8081 47.8819 66.4123 47.3947 66.8974C46.6859 67.6031 45.7225 68 44.7192 68H39.5033C38.5 68 37.5388 67.6031 36.83 66.8974C36.1191 66.1917 35.7204 65.2347 35.7204 64.2357V64.2313C35.7204 63.2324 36.1191 62.2753 36.83 61.5696C37.5388 60.864 38.5 60.467 39.5033 60.467H44.7192C45.7224 60.467 46.6859 60.864 47.3947 61.5696C47.8819 62.0548 48.223 62.659 48.3891 63.3139H52.6637C55.6537 63.3139 58.5242 62.1319 60.6368 60.026C62.7519 57.92 63.9412 55.0642 63.9412 52.0874V47.7145C63.846 47.7189 63.7508 47.7211 63.6555 47.7211H62.557C62.2381 53.8316 57.1595 58.6901 50.9427 58.6901H32.0551C25.838 58.6901 20.7615 53.8318 20.4429 47.721ZM19.0919 32.6106C19.176 32.6062 19.258 32.604 19.3421 32.604H20.5536C21.3842 27.0226 26.2169 22.7398 32.0551 22.7398H50.9427C56.781 22.7398 61.6157 27.0223 62.4464 32.604H63.6557C63.7398 32.604 63.824 32.6062 63.9081 32.6106C63.6889 29.5806 62.3821 26.7163 60.2094 24.553C57.8197 22.1735 54.5794 20.8372 51.1994 20.8372H31.7997C28.42 20.8372 25.1796 22.1735 22.7897 24.553C20.617 26.7163 19.3102 29.5808 19.091 32.6106H19.0919ZM20.4274 34.4431H19.3421C18.4164 34.4431 17.526 34.8092 16.8682 35.4642C16.2126 36.1147 15.8449 37.0012 15.8449 37.9274V42.3996C15.8449 43.3236 16.2126 44.2101 16.8682 44.8628C17.526 45.5178 18.4164 45.8839 19.3421 45.8839H20.4274V34.4431ZM62.573 45.884H63.6561C64.5841 45.884 65.4744 45.518 66.1301 44.863C66.7856 44.2103 67.1555 43.3238 67.1555 42.3998V37.9276C67.1555 37.0014 66.7856 36.1149 66.1301 35.4643C65.4745 34.8093 64.5841 34.4433 63.6561 34.4433H62.573V45.884ZM22.2724 34.3178V47.1125C22.2724 52.491 26.6533 56.853 32.0553 56.853H50.9429C56.347 56.853 60.728 52.491 60.728 47.1125V34.3178C60.728 28.9393 56.3471 24.5773 50.9429 24.5773H32.0553C26.6534 24.5773 22.2724 28.9392 22.2724 34.3178ZM44.7196 62.3042H39.5037C38.9899 62.3042 38.4982 62.507 38.135 62.8687C37.7717 63.2303 37.5658 63.7199 37.5658 64.2315V64.236C37.5658 64.7476 37.7717 65.2371 38.135 65.5988C38.4982 65.9605 38.9899 66.1633 39.5037 66.1633H44.7196C45.2334 66.1633 45.7273 65.9605 46.0906 65.5988C46.4539 65.2372 46.6576 64.7476 46.6576 64.236V64.2315C46.6576 63.7199 46.4538 63.2304 46.0906 62.8687C45.7274 62.507 45.2335 62.3042 44.7196 62.3042ZM51.756 31.4268C55.0649 31.4268 57.7491 34.0996 57.7491 37.3962V44.0341C57.7491 47.3308 55.0647 50.0035 51.756 50.0035H31.2445C27.9334 50.0035 25.2514 47.3307 25.2514 44.0341V37.3962C25.2514 34.0994 27.9335 31.4268 31.2445 31.4268H51.756ZM51.756 33.266H31.2445C28.9521 33.266 27.0961 35.1139 27.0961 37.3963V44.0342C27.0961 46.3144 28.9521 48.1645 31.2445 48.1645H51.756C54.0461 48.1645 55.9043 46.3144 55.9043 44.0342V37.3963C55.9043 35.1139 54.0461 33.266 51.756 33.266ZM48.2455 36.4305C50.6198 36.4305 52.5489 38.3512 52.5489 40.7152C52.5489 43.0792 50.6198 44.9999 48.2455 44.9999C45.869 44.9999 43.9421 43.0792 43.9421 40.7152C43.9421 38.3512 45.869 36.4305 48.2455 36.4305ZM48.2455 38.2674C46.8878 38.2674 45.7871 39.3634 45.7871 40.7152C45.7871 42.0648 46.8878 43.163 48.2455 43.163C49.601 43.163 50.7039 42.0648 50.7039 40.7152C50.7039 39.3634 49.601 38.2674 48.2455 38.2674ZM34.7551 36.4305C37.1293 36.4305 39.0562 38.3512 39.0562 40.7152C39.0562 43.0792 37.1293 44.9999 34.7551 44.9999C32.3786 44.9999 30.4494 43.0792 30.4494 40.7152C30.4494 38.3512 32.3785 36.4305 34.7551 36.4305ZM34.7551 38.2674C33.3974 38.2674 32.2944 39.3634 32.2944 40.7152C32.2944 42.0648 33.3974 43.163 34.7551 43.163C36.1105 43.163 37.2113 42.0648 37.2113 40.7152C37.2113 39.3634 36.1105 38.2674 34.7551 38.2674Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>AI Care Assistant</h4>
                <p>
                  Available on Plus and Pro, the AI Care Assistant actively monitors
                  your entire plant collection and proactively surfaces recommendations
                  — suggesting when to repot, when to prune, when to move a plant to
                  better light, and what to do when it detects early signs of stress or
                  disease.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      d="M23.312 48.4813L41.162 56.1313C41.2678 56.1766 41.3818 56.2 41.4969 56.2C41.612 56.2 41.7259 56.1766 41.8317 56.1313L59.6817 48.4813C59.789 48.4357 59.8857 48.3684 59.9657 48.2837C60.0458 48.199 60.1074 48.0987 60.1469 47.989C60.1864 47.8794 60.2027 47.7627 60.195 47.6465C60.1873 47.5302 60.1556 47.4167 60.102 47.3133L60.1034 47.3125L42.2534 12.4625C42.1821 12.3233 42.0737 12.2064 41.9402 12.1248C41.8068 12.0432 41.6533 12 41.4969 12C41.3404 12 41.187 12.0432 41.0535 12.1248C40.92 12.2064 40.8116 12.3233 40.7403 12.4625L22.8903 47.3125L22.8918 47.3133C22.8381 47.4167 22.8065 47.5302 22.7987 47.6465C22.791 47.7627 22.8074 47.8794 22.8469 47.989C22.8863 48.0987 22.948 48.199 23.028 48.2837C23.1081 48.3684 23.2048 48.4357 23.312 48.4813ZM42.3469 16.3741L57.5164 45.9907L42.3469 39.4895V16.3741ZM40.6469 39.4895L25.4774 45.9907L40.6469 16.3741V39.4895ZM40.6469 41.3391V54.061L25.8047 47.7L40.6469 41.3391ZM42.3469 54.061V41.3391L57.1891 47.7L42.3469 54.061Z"
                      fill="white"
                    />
                    <path
                      d="M59.3523 59.6055H57.6523V61.3055H59.3523V59.6055Z"
                      fill="white"
                    />
                    <path
                      d="M16.85 51.9531H19.2145L35.9054 59.6031H27.05V61.3031H38.95V62.1531C38.95 62.2648 38.972 62.3753 39.0147 62.4784C39.0574 62.5815 39.12 62.6752 39.199 62.7542C39.2779 62.8331 39.3716 62.8957 39.4747 62.9384C39.5778 62.9811 39.6884 63.0031 39.8 63.0031H43.2C43.3116 63.0031 43.4222 62.9811 43.5253 62.9384C43.6284 62.8957 43.7221 62.8331 43.801 62.7542C43.88 62.6752 43.9426 62.5815 43.9853 62.4784C44.028 62.3753 44.05 62.2648 44.05 62.1531V61.3031H55.95V59.6031H47.0946L63.7855 51.9531H66.15C66.2616 51.9531 66.3722 51.9311 66.4753 51.8884C66.5784 51.8457 66.6721 51.7831 66.751 51.7042C66.83 51.6252 66.8926 51.5315 66.9353 51.4284C66.978 51.3253 67 51.2147 67 51.1031V47.7031C67 47.5915 66.978 47.481 66.9353 47.3778C66.8926 47.2747 66.83 47.181 66.751 47.1021C66.6721 47.0231 66.5784 46.9605 66.4753 46.9178C66.3722 46.8751 66.2616 46.8531 66.15 46.8531H65.3V39.2031H63.6V46.8531H62.75C62.6384 46.8531 62.5278 46.8751 62.4247 46.9178C62.3216 46.9605 62.2279 47.0231 62.149 47.1021C62.07 47.181 62.0074 47.2747 61.9647 47.3778C61.922 47.481 61.9 47.5915 61.9 47.7031V50.9473L44.05 59.1285V58.7531C44.05 58.6415 44.028 58.531 43.9853 58.4278C43.9426 58.3247 43.88 58.231 43.801 58.1521C43.7221 58.0731 43.6284 58.0105 43.5253 57.9678C43.4222 57.9251 43.3116 57.9031 43.2 57.9031H39.8C39.6884 57.9031 39.5778 57.9251 39.4747 57.9678C39.3716 58.0105 39.2779 58.0731 39.199 58.1521C39.12 58.231 39.0574 58.3247 39.0147 58.4278C38.972 58.531 38.95 58.6415 38.95 58.7531V59.1285L21.1 50.9473V47.7031C21.1 47.5915 21.078 47.481 21.0353 47.3778C20.9926 47.2747 20.93 47.181 20.851 47.1021C20.7721 47.0231 20.6784 46.9605 20.5753 46.9178C20.4722 46.8751 20.3616 46.8531 20.25 46.8531H19.4V39.2031H17.7V46.8531H16.85C16.7384 46.8531 16.6278 46.8751 16.5247 46.9178C16.4216 46.9605 16.3279 47.0231 16.249 47.1021C16.17 47.181 16.1074 47.2747 16.0647 47.3778C16.022 47.481 16 47.5915 16 47.7031V51.1031C16 51.2147 16.022 51.3253 16.0647 51.4284C16.1074 51.5315 16.17 51.6252 16.249 51.7042C16.3279 51.7831 16.4216 51.8457 16.5247 51.8884C16.6278 51.9311 16.7384 51.9531 16.85 51.9531ZM63.6 48.5531H65.3V50.2531H63.6V48.5531ZM40.65 59.6031H42.35V61.3031H40.65V59.6031ZM17.7 48.5531H19.4V50.2531H17.7V48.5531Z"
                      fill="white"
                    />
                    <path
                      d="M25.3484 59.6055H23.6484V61.3055H25.3484V59.6055Z"
                      fill="white"
                    />
                    <path
                      d="M65.3016 35.7969H63.6016V37.4969H65.3016V35.7969Z"
                      fill="white"
                    />
                    <path
                      d="M19.3992 35.7969H17.6992V37.4969H19.3992V35.7969Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>HD Renders</h4>
                <p>
                  Your AI landscape generation plans are delivered in high definition on
                  Plus and Pro plans — giving you sharper, more detailed visual previews
                  of your future garden that you can zoom into, share, and reference
                  clearly when building your garden.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      d="M51.7565 18H29.4272C28.0841 18.0055 26.9982 19.0905 27 20.4234V62.5766C26.9982 63.9095 28.0841 64.9945 29.4272 65H61.5728C62.9159 64.9945 64.0018 63.9095 64 62.5766V31.9586L51.7565 18ZM52.1598 20.697L61.6337 31.4975H53.1089C52.5835 31.4939 52.1598 31.0661 52.1617 30.5429L52.1598 20.697ZM28.4798 20.4253V20.4234C28.4761 20.1719 28.5741 19.9296 28.7517 19.7496C28.9293 19.5697 29.1735 19.4688 29.427 19.4688H50.6798V29.412H28.4798L28.4798 20.4253ZM62.5198 62.5766C62.5235 62.8281 62.4254 63.0705 62.2478 63.2504C62.0702 63.4303 61.826 63.5313 61.5726 63.5313H29.427C29.1735 63.5313 28.9293 63.4303 28.7517 63.2504C28.5741 63.0705 28.4761 62.8281 28.4798 62.5766V30.8809H50.7148C50.8758 32.0705 51.897 32.961 53.1069 32.9665H62.5197L62.5198 62.5766ZM32.9198 20.9376H31.4398C31.2437 20.9376 31.055 21.0147 30.9162 21.1524C30.7775 21.2901 30.6998 21.4773 30.6998 21.672V27.5469C30.6942 27.7452 30.7701 27.9362 30.9107 28.0775C31.0494 28.2207 31.24 28.2997 31.4398 28.2997C31.6396 28.2997 31.8301 28.2207 31.9689 28.0775C32.1095 27.9362 32.1853 27.7452 32.1798 27.5469V25.3438H32.9198C34.1334 25.3255 35.1083 24.3451 35.1083 23.1407C35.1083 21.9363 34.1334 20.9559 32.9198 20.9376ZM32.9198 23.8751H32.1798V22.4063H32.9198C33.3212 22.4155 33.6413 22.7423 33.6413 23.1407C33.6413 23.5391 33.3212 23.8659 32.9198 23.8751ZM38.8398 20.9376H37.3598C36.9509 20.9376 36.6198 21.2662 36.6198 21.6719V27.5469C36.6198 27.7415 36.6975 27.9288 36.8362 28.0665C36.975 28.2042 37.1637 28.2813 37.3598 28.2813H38.8398C40.0645 28.2795 41.058 27.2936 41.0598 26.0782V23.1407C41.058 21.9253 40.0663 20.9394 38.8398 20.9376ZM39.5798 26.0784C39.5798 26.4842 39.2486 26.8128 38.8398 26.8128H38.0998V22.4066H38.8398C39.2486 22.4066 39.5798 22.7352 39.5798 23.1409V26.0784ZM44.0198 22.4066V23.8753H46.2398C46.4396 23.8698 46.632 23.9451 46.7744 24.0846C46.9187 24.2223 46.9983 24.4114 46.9983 24.6097C46.9983 24.808 46.9187 24.9971 46.7744 25.1348C46.632 25.2743 46.4396 25.3496 46.2398 25.344H44.0198V27.5472C44.0253 27.7454 43.9495 27.9364 43.8089 28.0777C43.6701 28.221 43.4796 28.2999 43.2798 28.2999C43.08 28.2999 42.8894 28.221 42.7507 28.0777C42.6101 27.9364 42.5342 27.7454 42.5398 27.5472V21.6722C42.5398 21.2664 42.8709 20.9378 43.2798 20.9378H46.2398C46.4396 20.9323 46.632 21.0076 46.7744 21.1471C46.9187 21.2848 46.9983 21.4739 46.9983 21.6722C46.9983 21.8705 46.9187 22.0596 46.7744 22.1973C46.632 22.3368 46.4396 22.4121 46.2398 22.4066L44.0198 22.4066ZM30.6998 36.3599V58.391C30.7016 59.6082 31.6951 60.5923 32.9198 60.5941H58.0798C59.3045 60.5923 60.2979 59.6082 60.2998 58.391V36.3599C60.2979 35.1427 59.3045 34.1586 58.0798 34.1567H32.9198C31.6951 34.1586 30.7016 35.1427 30.6998 36.3599ZM58.8198 36.3599V58.391C58.8198 58.7968 58.4886 59.1254 58.0798 59.1254H32.9198C32.5109 59.1254 32.1798 58.7968 32.1798 58.391V36.3599C32.1798 35.9541 32.5109 35.6255 32.9198 35.6255H58.0798C58.4886 35.6255 58.8198 35.9541 58.8198 36.3599ZM38.4844 56.8598C38.5917 56.8745 38.699 56.8818 38.8063 56.8818C39.3168 56.8781 39.8108 56.7074 40.2123 56.3953C41.0725 55.7618 42.0586 53.4541 42.4841 52.3801L48.2042 51.4768C48.9405 52.3672 50.6 54.2655 51.6064 54.6052H51.6045C51.8654 54.697 52.1392 54.7447 52.4148 54.7465C52.7534 54.7465 53.0901 54.6694 53.3953 54.5207C54.0557 54.1774 54.5497 53.5844 54.768 52.8757C55.2841 51.4033 54.7088 50.0466 53.3694 49.5766L53.3565 49.5729C52.3852 49.2534 50.0801 49.6757 48.8905 49.9309L45.172 45.3741C45.6549 44.2138 46.7686 41.3571 46.5688 40.1379H46.5706C46.4652 39.3539 46.0027 38.6618 45.3145 38.2634C44.6429 37.9036 43.8678 37.7787 43.1149 37.9109C41.337 38.201 40.277 39.5081 40.536 41.0797C40.7358 42.3777 42.9243 44.9737 43.6273 45.7797L41.5682 51.0874C40.4434 51.1902 37.8682 51.4876 36.9913 52.1467V52.1485C36.4918 52.5029 36.1588 53.0445 36.07 53.6467C35.9868 54.3884 36.2051 55.132 36.6768 55.7121C37.1004 56.3198 37.7517 56.7331 38.4844 56.8598ZM52.8808 50.9646C53.6949 51.2565 53.4599 52.1304 53.3674 52.3984C53.273 52.7344 53.0492 53.0208 52.7439 53.1971C52.5367 53.2962 52.2981 53.3017 52.0853 53.2154C51.719 53.0924 50.8015 52.202 49.9264 51.2198C51.2177 50.9811 52.4905 50.8416 52.8827 50.9646L52.8808 50.9646ZM41.9975 40.854C41.8477 39.9415 42.6006 39.4862 43.3462 39.3614C43.472 39.343 43.5978 39.3338 43.7254 39.3338C44.0196 39.3246 44.3119 39.3944 44.5709 39.5339C44.8725 39.7102 45.0723 40.0168 45.1093 40.3619V40.3711C45.1944 40.8852 44.706 42.5045 44.1047 44.0613C43.0465 42.7652 42.0771 41.3717 41.9975 40.854ZM44.6948 47.1219L47.1683 50.1548L43.2778 50.768L44.6948 47.1219ZM37.8759 53.3254L37.8833 53.3217C38.2071 53.0775 39.4632 52.8223 40.7693 52.6553C40.2439 53.8578 39.6427 54.9869 39.3282 55.2219L39.3263 55.22C39.1506 55.3669 38.9212 55.433 38.6955 55.4036C38.3532 55.3283 38.0535 55.1227 37.8612 54.8327C37.6281 54.5609 37.5115 54.2121 37.5337 53.856C37.5689 53.6393 37.691 53.4484 37.8741 53.3254H37.8759Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>PDF Garden Plan Export</h4>
                <p>
                  Exclusive to Pro, PDF export lets you save your complete AI garden
                  plan as a professional document — including your plant placement map,
                  care schedule, setup timeline, and maintenance score — so you can
                  print it, share it, or hand it to someone helping you build your
                  garden.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M23.5063 55.4876L33.3291 58.1154L35.5021 50.0148C35.6068 49.6507 35.6352 49.2689 35.5853 48.8934C35.5355 48.5178 35.4085 48.1566 35.2124 47.8324L29.429 37.811C29.1962 37.3946 28.8075 37.0877 28.3483 36.9577C27.889 36.8277 27.3969 36.8853 26.9802 37.1179C26.5635 37.3505 26.2563 37.7389 26.1262 38.1978C25.9962 38.6567 26.0538 39.1484 26.2866 39.5648C26.3082 39.5944 26.3269 39.6261 26.3423 39.6594L28.1252 42.7939C28.168 42.8676 28.1957 42.9491 28.2069 43.0337C28.218 43.1182 28.2122 43.2041 28.1899 43.2864C28.1677 43.3687 28.1293 43.4457 28.0771 43.5131C28.0249 43.5805 27.9598 43.6369 27.8856 43.6791C27.7354 43.7642 27.5576 43.7868 27.3908 43.742C27.224 43.6972 27.0815 43.5886 26.9942 43.4397L23.8629 38.0226C23.6631 37.6854 23.534 37.3112 23.4832 36.9227C23.4325 36.5341 23.4612 36.1393 23.5676 35.7622L26.5707 24.5606C26.6689 24.1928 26.6558 23.8042 26.5332 23.4438C26.4105 23.0835 26.1838 22.7675 25.8816 22.5358C25.5793 22.3041 25.2152 22.167 24.8351 22.1419C24.455 22.1169 24.076 22.2049 23.7459 22.3948C23.5265 22.5209 23.3343 22.6891 23.1804 22.8898C23.0264 23.0904 22.9137 23.3196 22.8488 23.564L18.5197 39.7095C18.2864 40.5208 18.2224 41.3714 18.3317 42.2084C18.441 43.0454 18.7211 43.8511 19.1548 44.5755L23.9743 52.9266C24.0596 53.075 24.0836 53.2508 24.0412 53.4165L23.484 55.4987L23.5063 55.4876ZM36.4493 60.8713L35.4408 64.6293C35.3116 65.1032 35 65.5067 34.5741 65.7518C34.1482 65.9969 33.6426 66.0638 33.1676 65.9377L19.7287 62.3411C19.2545 62.212 18.8507 61.9007 18.6054 61.4751C18.36 61.0495 18.2932 60.5443 18.4194 60.0696L19.4223 56.3172C19.5528 55.8427 19.8652 55.4387 20.2917 55.1928C20.7183 54.9468 21.2246 54.8787 21.7011 55.0032L22.2582 55.148L22.743 53.3275L18.0516 45.2268C17.532 44.355 17.1957 43.3865 17.0635 42.3804C16.9313 41.3743 17.0059 40.3518 17.2827 39.3755L21.6119 23.2299C21.7199 22.8206 21.908 22.4367 22.1652 22.1003C22.4225 21.764 22.7438 21.4819 23.1107 21.2702C23.6636 20.9523 24.2982 20.805 24.9347 20.8469C25.5711 20.8887 26.181 21.1179 26.6874 21.5054C27.1938 21.893 27.5741 22.4216 27.7804 23.0247C27.9866 23.6278 28.0097 24.2784 27.8466 24.8946L24.8491 36.1018C24.7863 36.313 24.7683 36.535 24.7961 36.7535C24.8239 36.9721 24.897 37.1824 25.0106 37.3712L25.0497 37.438C25.2875 36.9164 25.6653 36.4708 26.1413 36.1508C26.6172 35.8308 27.1726 35.6488 27.7458 35.6252C28.319 35.6015 28.8875 35.7371 29.3882 36.0168C29.8889 36.2965 30.3023 36.7095 30.5823 37.2098L36.3434 47.181C36.6232 47.6547 36.8044 48.1799 36.8762 48.7251C36.948 49.2704 36.9089 49.8246 36.7613 50.3544L34.5883 58.455C35.3071 58.6499 35.7751 58.7223 36.232 59.4238C36.3655 59.6373 36.4537 59.876 36.4911 60.125C36.5285 60.374 36.5143 60.628 36.4493 60.8713ZM34.1816 64.2897C34.1425 64.431 34.0492 64.5512 33.9219 64.6242C33.7946 64.6971 33.6437 64.717 33.5019 64.6794L20.0686 61.0829C19.9284 61.0437 19.8091 60.9513 19.7362 60.8255C19.6633 60.6996 19.6426 60.5502 19.6786 60.4092L20.6815 56.6512C20.7206 56.5099 20.8139 56.3897 20.9412 56.3167C21.0684 56.2438 21.2194 56.2239 21.3612 56.2615L34.8112 59.8747C34.9537 59.9126 35.0753 60.0054 35.1494 60.1327C35.2236 60.26 35.2442 60.4115 35.2068 60.554L34.1983 64.3064L34.1816 64.2897ZM47.8043 60.5373L48.8128 64.2897C48.8519 64.431 48.9453 64.5512 49.0725 64.6242C49.1998 64.6971 49.3507 64.717 49.4926 64.6794L62.9258 61.0829C63.066 61.0437 63.1853 60.9513 63.2582 60.8255C63.3311 60.6996 63.3518 60.5502 63.3159 60.4092L62.313 56.6512C62.2738 56.5099 62.1805 56.3897 62.0532 56.3167C61.926 56.2438 61.775 56.2239 61.6332 56.2615L48.1832 59.8747C48.0408 59.9126 47.9192 60.0054 47.845 60.1327C47.7709 60.26 47.7502 60.4115 47.7876 60.554L47.8043 60.5373ZM49.6653 58.1154L47.4923 50.0148C47.3896 49.6505 47.3623 49.269 47.4121 48.8938C47.4619 48.5185 47.5878 48.1574 47.7821 47.8324L53.5654 37.811C53.7982 37.3946 54.1869 37.0877 54.6462 36.9577C55.1054 36.8277 55.5975 36.8853 56.0142 37.1179C56.4309 37.3505 56.7381 37.7389 56.8682 38.1978C56.9983 38.6567 56.9406 39.1484 56.7079 39.5648C56.6862 39.5944 56.6676 39.6261 56.6521 39.6594L54.8692 42.7939C54.8264 42.8676 54.7987 42.9491 54.7876 43.0337C54.7765 43.1182 54.7822 43.2041 54.8045 43.2864C54.8268 43.3687 54.8651 43.4457 54.9173 43.5131C54.9696 43.5805 55.0346 43.6369 55.1088 43.6791C55.2591 43.7642 55.4368 43.7868 55.6036 43.742C55.7705 43.6972 55.9129 43.5886 56.0003 43.4397L59.1315 38.0226C59.3313 37.6854 59.4604 37.3112 59.5112 36.9227C59.562 36.5341 59.5333 36.1393 59.4268 35.7622L56.4126 24.594C56.3442 24.35 56.3252 24.0948 56.3568 23.8433C56.3883 23.5919 56.4698 23.3493 56.5964 23.1297C56.7223 22.9104 56.8903 22.7181 57.0907 22.5638C57.2911 22.4095 57.5201 22.2963 57.7644 22.2306C58.0087 22.1649 58.2636 22.148 58.5145 22.181C58.7654 22.214 59.0072 22.2961 59.2263 22.4227C59.4456 22.5487 59.6378 22.7169 59.7918 22.9176C59.9457 23.1183 60.0584 23.3474 60.1233 23.5918L64.4525 39.7374C64.6857 40.5487 64.7497 41.3992 64.6404 42.2362C64.5312 43.0732 64.251 43.8789 63.8173 44.6033L58.9978 52.9544C58.9125 53.1028 58.8885 53.2786 58.931 53.4444L59.4881 55.5266L49.6653 58.1154ZM47.5536 64.6293L46.5451 60.8713C46.4192 60.3959 46.4868 59.89 46.7332 59.4643C46.9797 59.0385 47.3848 58.7277 47.8601 58.5998L48.4172 58.455L46.2331 50.3544C46.0855 49.8246 46.0464 49.2704 46.1182 48.7251C46.19 48.1799 46.3712 47.6547 46.651 47.181L52.44 37.1596C52.7245 36.6666 53.1396 36.2614 53.6395 35.9887C54.1395 35.716 54.7051 35.5864 55.274 35.614C55.843 35.6416 56.3933 35.8254 56.8644 36.1453C57.3356 36.4651 57.7094 36.9086 57.9448 37.4269L57.9838 37.3601C58.0974 37.1713 58.1705 36.9609 58.1983 36.7424C58.2261 36.5238 58.2081 36.3019 58.1454 36.0907L55.1422 24.8946C54.9752 24.2772 54.9958 23.6241 55.2014 23.0185C55.4069 22.4128 55.7881 21.8819 56.2964 21.4933C56.8048 21.1048 57.4173 20.8761 58.0561 20.8363C58.6949 20.7966 59.3311 20.9476 59.8837 21.2702C60.2517 21.4813 60.5741 21.7632 60.8323 22.0996C61.0905 22.4359 61.2794 22.8201 61.3881 23.2299L65.7173 39.3755C65.9941 40.3518 66.0687 41.3743 65.9365 42.3804C65.8043 43.3865 65.468 44.355 64.9484 45.2268L60.2682 53.3275L60.7529 55.148L61.3101 55.0032C61.7865 54.8787 62.2929 54.9468 62.7194 55.1928C63.1459 55.4387 63.4583 55.8427 63.5889 56.3172L64.5918 60.0696C64.718 60.5443 64.6511 61.0495 64.4058 61.4751C64.1605 61.9007 63.7566 62.212 63.2824 62.3411L49.8547 65.9377C49.3797 66.0638 48.874 65.9969 48.4481 65.7518C48.0222 65.5067 47.7107 65.1032 47.5815 64.6293H47.5536ZM37.7865 29.5545C37.7101 29.623 37.6511 29.7086 37.614 29.8042C37.577 29.8998 37.5631 30.0028 37.5734 30.1047C37.5837 30.2067 37.618 30.3049 37.6734 30.3911C37.7288 30.4774 37.8038 30.5494 37.8923 30.6012L40.0597 31.8539L37.129 36.9258C37.0336 37.0624 36.9942 37.2304 37.0189 37.3951C37.0436 37.5599 37.1306 37.7089 37.2618 37.8116C37.3931 37.9142 37.5588 37.9627 37.7248 37.9471C37.8908 37.9315 38.0444 37.8529 38.1542 37.7275L45.2079 31.5087C45.2868 31.4394 45.3476 31.352 45.385 31.2539C45.4225 31.1559 45.4355 31.0502 45.4228 30.9461C45.4102 30.8419 45.3724 30.7424 45.3126 30.6561C45.2528 30.5698 45.1729 30.4994 45.0798 30.4509L42.9347 29.2094L45.8654 24.1374C45.9428 24.0035 45.97 23.8463 45.9421 23.6942C45.9141 23.542 45.8329 23.4047 45.7129 23.3069C45.5929 23.2091 45.442 23.1572 45.2872 23.1605C45.1324 23.1637 44.9839 23.2219 44.8681 23.3246L37.7865 29.5712V29.5545ZM42.7508 26.91L41.4972 29.1259C41.4544 29.1996 41.4267 29.2811 41.4156 29.3656C41.4045 29.4501 41.4102 29.536 41.4325 29.6183C41.4548 29.7006 41.4931 29.7777 41.5453 29.8451C41.5976 29.9125 41.6626 29.9689 41.7368 30.0111L43.6869 31.1246L40.2492 34.1532L41.4972 31.9597C41.5824 31.8095 41.605 31.6319 41.5602 31.4652C41.5154 31.2985 41.4067 31.1561 41.2576 31.0689L39.3131 29.9554L42.7341 26.9379L42.7508 26.91ZM44.4223 43.5176H38.5609C38.3573 43.5183 38.1583 43.5793 37.9893 43.6929C37.8203 43.8065 37.6887 43.9675 37.6112 44.1558C37.5337 44.344 37.5138 44.5509 37.5539 44.7505C37.594 44.95 37.6924 45.1332 37.8366 45.277C37.9309 45.3736 38.0435 45.4505 38.1679 45.5031C38.2922 45.5557 38.4259 45.5829 38.5609 45.5832H44.4335C44.5756 45.5936 44.7183 45.5746 44.8528 45.5275C44.9872 45.4803 45.1105 45.4059 45.2149 45.309C45.3192 45.2121 45.4025 45.0947 45.4594 44.9642C45.5164 44.8336 45.5457 44.6928 45.5457 44.5504C45.5457 44.408 45.5164 44.2672 45.4594 44.1366C45.4025 44.0061 45.3192 43.8887 45.2149 43.7918C45.1105 43.6949 44.9872 43.6205 44.8528 43.5733C44.7183 43.5262 44.5756 43.5072 44.4335 43.5176H44.4223ZM39.2685 46.9026L39.7366 47.9605C39.7708 48.0452 39.8304 48.1175 39.9071 48.1673C39.9839 48.2171 40.0741 48.242 40.1656 48.2388H42.8623C42.9522 48.2413 43.0407 48.2166 43.1163 48.1679C43.1918 48.1193 43.2509 48.0489 43.2857 47.966L43.7705 46.9026H39.2685ZM45.2637 46.7523L44.4725 48.5005C44.3347 48.8118 44.1089 49.0762 43.8229 49.2612C43.5368 49.4461 43.203 49.5436 42.8623 49.5416H40.1544C39.8101 49.5436 39.4729 49.4444 39.1846 49.2563C38.8963 49.0683 38.6697 48.7996 38.5331 48.4838L37.7698 46.7635C37.4006 46.63 37.071 46.4059 36.8113 46.1117C36.5515 45.8176 36.37 45.4629 36.2835 45.0803C36.1969 44.6977 36.208 44.2995 36.3159 43.9223C36.4237 43.5451 36.6248 43.2011 36.9006 42.9219L36.6053 41.4243C36.4373 40.504 35.9254 39.682 35.1734 39.1249C33.4416 37.8034 32.1681 35.9726 31.532 33.8901C30.8959 31.8075 30.9293 29.5782 31.6273 27.5156C32.3254 25.453 33.6531 23.661 35.4235 22.3917C37.194 21.1224 39.3182 20.4398 41.4972 20.4398C43.6762 20.4398 45.8004 21.1224 47.5709 22.3917C49.3414 23.661 50.669 25.453 51.3671 27.5156C52.0652 29.5782 52.0985 31.8075 51.4624 33.8901C50.8263 35.9726 49.5528 37.8034 47.8211 39.1249C47.069 39.682 46.5571 40.504 46.3891 41.4243L46.0938 42.9219C46.3677 43.1993 46.5678 43.5407 46.676 43.915C46.7842 44.2893 46.7971 44.6847 46.7135 45.0653C46.63 45.4459 46.4525 45.7995 46.1974 46.0941C45.9422 46.3888 45.6174 46.615 45.2525 46.7523H45.2637ZM42.1491 19.1769V17.6514C42.1491 17.4786 42.0804 17.3129 41.9582 17.1908C41.8359 17.0686 41.6701 17 41.4972 17C41.3243 17 41.1585 17.0686 41.0363 17.1908C40.914 17.3129 40.8453 17.4786 40.8453 17.6514V19.1769C40.8453 19.3496 40.914 19.5153 41.0363 19.6375C41.1585 19.7596 41.3243 19.8283 41.4972 19.8283C41.6701 19.8283 41.8359 19.7596 41.9582 19.6375C42.0804 19.5153 42.1491 19.3496 42.1491 19.1769ZM35.6693 20.5576C35.7271 20.6307 35.7686 20.7154 35.791 20.8059C35.8133 20.8964 35.8159 20.9906 35.7987 21.0823C35.7814 21.1739 35.7447 21.2607 35.6909 21.3369C35.6372 21.4131 35.5677 21.4769 35.4872 21.524C35.4067 21.5711 35.317 21.6003 35.2242 21.6098C35.1313 21.6193 35.0376 21.6087 34.9492 21.5788C34.8608 21.549 34.7799 21.5005 34.7119 21.4367C34.6438 21.3729 34.5903 21.2952 34.5549 21.209L33.7916 19.8895C33.7405 19.8162 33.7052 19.7331 33.6879 19.6455C33.6706 19.5579 33.6716 19.4676 33.691 19.3804C33.7104 19.2933 33.7476 19.211 33.8004 19.139C33.8532 19.0669 33.9204 19.0065 33.9977 18.9617C34.075 18.9169 34.1608 18.8886 34.2496 18.8786C34.3384 18.8686 34.4283 18.8771 34.5137 18.9036C34.599 18.9301 34.678 18.974 34.7455 19.0326C34.813 19.0911 34.8676 19.163 34.9059 19.2437L35.6693 20.5576ZM30.7495 25.0115C30.8825 25.1041 30.9759 25.2433 31.011 25.4015C31.0462 25.5597 31.0205 25.7253 30.9392 25.8655C30.8578 26.0057 30.7267 26.1101 30.5718 26.1582C30.417 26.2063 30.2497 26.1944 30.1032 26.125L28.7827 25.3567C28.6964 25.3213 28.6186 25.2678 28.5548 25.1999C28.4909 25.1319 28.4424 25.051 28.4125 24.9627C28.3826 24.8744 28.3721 24.7807 28.3815 24.688C28.391 24.5952 28.4203 24.5056 28.4674 24.4251C28.5145 24.3447 28.5783 24.2752 28.6546 24.2215C28.7309 24.1679 28.8178 24.1311 28.9095 24.1139C29.0012 24.0967 29.0955 24.0993 29.1861 24.1216C29.2767 24.1439 29.3614 24.1854 29.4346 24.2432L30.7495 25.0004V25.0115ZM48.4507 21.2257L49.214 19.9118C49.2773 19.766 49.2851 19.6022 49.236 19.4512C49.1868 19.3001 49.0841 19.1721 48.9472 19.0914C48.8103 19.0107 48.6486 18.9828 48.4925 19.0128C48.3364 19.0429 48.1967 19.129 48.0996 19.2548L47.3363 20.5743C47.2784 20.6474 47.2369 20.7321 47.2146 20.8226C47.1923 20.9131 47.1896 21.0073 47.2069 21.099C47.2242 21.1906 47.2609 21.2774 47.3146 21.3536C47.3684 21.4298 47.4378 21.4936 47.5184 21.5407C47.5989 21.5878 47.6886 21.617 47.7814 21.6265C47.8742 21.636 47.968 21.6254 48.0564 21.5955C48.1448 21.5657 48.2257 21.5172 48.2937 21.4534C48.3617 21.3896 48.4152 21.3119 48.4507 21.2257ZM52.908 26.1361L54.2118 25.3567C54.2981 25.3213 54.3758 25.2678 54.4396 25.1999C54.5035 25.1319 54.552 25.051 54.5819 24.9627C54.6118 24.8744 54.6223 24.7807 54.6129 24.688C54.6034 24.5952 54.5741 24.5056 54.527 24.4251C54.4799 24.3447 54.4161 24.2752 54.3398 24.2215C54.2635 24.1679 54.1766 24.1311 54.0849 24.1139C53.9933 24.0967 53.8989 24.0993 53.8084 24.1216C53.7178 24.1439 53.633 24.1854 53.5599 24.2432L52.245 25.0004C52.1642 25.0387 52.0923 25.0932 52.0337 25.1607C51.9751 25.2282 51.9312 25.307 51.9047 25.3923C51.8782 25.4776 51.8696 25.5675 51.8796 25.6562C51.8896 25.745 51.918 25.8307 51.9628 25.9079C52.0077 25.9852 52.068 26.0523 52.1402 26.1051C52.2123 26.1578 52.2946 26.195 52.3818 26.2144C52.4691 26.2338 52.5594 26.2348 52.6471 26.2175C52.7348 26.2002 52.8179 26.1649 52.8913 26.1139L52.908 26.1361ZM42.879 36.9314L41.5529 38.2008L40.2714 36.9147C40.1477 36.7943 39.9817 36.7269 39.809 36.7269C39.6363 36.7269 39.4703 36.7943 39.3465 36.9147C39.2856 36.9752 39.2372 37.0472 39.2041 37.1265C39.1711 37.2058 39.1541 37.2909 39.1541 37.3768C39.1541 37.4627 39.1711 37.5477 39.2041 37.627C39.2372 37.7063 39.2856 37.7783 39.3465 37.8389L40.901 39.3922V42.2316H38.5609C38.4075 42.2293 38.2542 42.2442 38.1041 42.2761L37.8868 41.1626C37.6548 39.9304 36.9689 38.8299 35.9645 38.0783C34.4513 36.9223 33.3387 35.3214 32.7834 33.5008C32.228 31.6801 32.2577 29.7313 32.8684 27.9284C33.479 26.1255 34.6399 24.5593 36.1877 23.4499C37.7355 22.3406 39.5924 21.7439 41.4972 21.7439C43.402 21.7439 45.2589 22.3406 46.8067 23.4499C48.3545 24.5593 49.5154 26.1255 50.1261 27.9284C50.7367 29.7313 50.7665 31.6801 50.2111 33.5008C49.6557 35.3214 48.5431 36.9223 47.0299 38.0783C46.532 38.4525 46.1071 38.9148 45.7763 39.4423C45.2989 40.3162 44.9979 41.2752 44.8904 42.265C44.7402 42.2331 44.587 42.2181 44.4335 42.2204H42.2048V39.381L43.7593 37.8277C43.8203 37.7672 43.8687 37.6952 43.9017 37.6159C43.9347 37.5366 43.9517 37.4515 43.9517 37.3656C43.9517 37.2797 43.9347 37.1947 43.9017 37.1154C43.8687 37.0361 43.8203 36.9641 43.7593 36.9035C43.6355 36.7832 43.4696 36.7158 43.2969 36.7158C43.1241 36.7158 42.9582 36.7832 42.8344 36.9035L42.879 36.9314ZM41.4972 23.2467C41.6604 23.2617 41.8121 23.3371 41.9226 23.4582C42.033 23.5792 42.0942 23.737 42.0942 23.9008C42.0942 24.0646 42.033 24.2225 41.9226 24.3435C41.8121 24.4645 41.6604 24.5399 41.4972 24.555C39.8392 24.555 38.2492 25.2131 37.0768 26.3846C35.9044 27.5561 35.2458 29.1449 35.2458 30.8016C35.2458 30.9744 35.1771 31.1401 35.0549 31.2622C34.9326 31.3844 34.7668 31.453 34.5939 31.453C34.421 31.453 34.2552 31.3844 34.133 31.2622C34.0107 31.1401 33.942 30.9744 33.942 30.8016C33.942 28.7989 34.7378 26.8781 36.1546 25.4614C37.5713 24.0447 39.4929 23.2481 41.4972 23.2467Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>Priority Generation and Support</h4>
                <p>
                  Pro plan users receive faster AI generation for their garden plans and
                  jump to the front of the queue for customer support. When you need
                  answers or your garden plan quickly, Pro ensures you get both without
                  waiting.
                </p>
              </div>
              <div className="feature-inner-card">
                <div className="feature-icon">
                  <svg
                    width={84}
                    height={84}
                    viewBox="0 0 84 84"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width={84} height={84} rx={40} fill="#01AF55" />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M27.1216 28.2321L26.1214 25.477L25.1211 28.2321H25.1189C25.0245 28.4961 24.7772 28.6766 24.4985 28.6834L21.581 28.7872L23.8422 30.5608C24.0895 30.7277 24.2018 31.0346 24.1232 31.3234L23.3185 34.1417L25.7236 32.5126C25.9596 32.3479 26.2698 32.3479 26.5058 32.5126L28.9221 34.1462L28.1174 31.3279C28.0387 31.0594 28.1332 30.7728 28.3534 30.6014L30.6551 28.7939L27.778 28.6901V28.6879C27.4836 28.6969 27.2183 28.5119 27.1216 28.2321ZM26.7642 23.2227L28.2725 27.325L32.6106 27.4762C32.8983 27.4897 33.1455 27.6815 33.2309 27.9568C33.3163 28.2298 33.2242 28.53 32.9972 28.706L29.5896 31.3799L30.7854 35.5746H30.7876C30.8663 35.8567 30.7607 36.1568 30.5224 36.326C30.2864 36.4953 29.9672 36.4975 29.729 36.3305L26.1371 33.9049L22.5183 36.3486C22.2778 36.5088 21.9653 36.5021 21.7316 36.3328C21.4978 36.1613 21.3944 35.8657 21.4708 35.5859L22.6666 31.3912L19.2681 28.706C19.0411 28.5323 18.9467 28.2344 19.0298 27.9614C19.113 27.6883 19.3557 27.4943 19.6412 27.4762L23.9793 27.325L25.4695 23.2228V23.225C25.5684 22.952 25.8247 22.7692 26.1146 22.7692C26.4046 22.7692 26.6608 22.952 26.7597 23.225L26.7642 23.2227ZM57.8366 28.2321L56.8409 25.477L55.8924 28.2321C55.798 28.4961 55.5507 28.6766 55.272 28.6834L52.3545 28.7872L54.6157 30.5608C54.863 30.7277 54.9753 31.0346 54.8922 31.3234L54.092 34.1417L56.4678 32.5126C56.7038 32.3479 57.0163 32.3479 57.25 32.5126L59.6663 34.1462L58.8617 31.3279C58.783 31.0594 58.8774 30.7706 59.0977 30.6014L61.3993 28.7939L58.5223 28.6901V28.6879C58.2323 28.6924 57.9716 28.5119 57.8727 28.2389L57.8366 28.2321ZM57.486 23.2227L58.9695 27.325L63.3076 27.4762H63.3098C63.6043 27.4739 63.865 27.659 63.9617 27.9365C64.0583 28.2163 63.9684 28.5254 63.7346 28.7059L60.3226 31.3911L61.5251 35.5858C61.5925 35.8589 61.4891 36.1432 61.2621 36.3102C61.0374 36.4749 60.7339 36.4884 60.4957 36.3418L56.8768 33.9048L53.2738 36.3418C53.0332 36.502 52.7208 36.4952 52.4871 36.326C52.2533 36.1567 52.1499 35.8589 52.2263 35.5791L53.4221 31.3843L50.0011 28.7059C49.7785 28.5254 49.6909 28.2253 49.7785 27.9522C49.8685 27.6792 50.118 27.4897 50.4034 27.4761L54.7415 27.3249L56.2317 23.2227V23.2249C56.3284 22.9519 56.5869 22.7691 56.8768 22.7691C57.1645 22.7691 57.423 22.9519 57.5197 23.2249L57.486 23.2227ZM43.13 23.2814L41.5071 18.7076L39.8506 23.2837V23.2814C39.7494 23.5454 39.5022 23.7237 39.2235 23.7327L34.3774 23.9064L38.158 26.8692C38.4098 27.0361 38.5222 27.3475 38.4413 27.6363L37.1061 32.3163L41.134 29.6018C41.3678 29.437 41.6802 29.437 41.9162 29.6018L45.9441 32.323L44.609 27.6431C44.5326 27.3723 44.627 27.0812 44.8495 26.9098L48.6706 23.9109L43.8088 23.7327C43.5189 23.7349 43.2581 23.5544 43.1592 23.2814L43.13 23.2814ZM42.1522 16.4536C42.0533 16.1805 41.7971 16 41.5071 16C41.2172 16 40.9609 16.1805 40.862 16.4536L38.7154 22.352L32.4446 22.5708C32.1569 22.5799 31.9051 22.7717 31.8152 23.047C31.7275 23.3222 31.8197 23.6246 32.0467 23.8029L36.9894 27.6794L35.2632 33.7379C35.162 34.0244 35.2609 34.3449 35.5059 34.5254C35.7509 34.7059 36.0858 34.7059 36.3286 34.5231L41.5073 31.0166L46.686 34.5344C46.9243 34.7014 47.2435 34.6991 47.4795 34.5299C47.7177 34.3606 47.8234 34.0583 47.7447 33.7785L46.0185 27.72L50.9499 23.8547C51.186 23.681 51.2871 23.3741 51.1994 23.0943C51.1118 22.8145 50.8578 22.6205 50.5633 22.6114L44.2988 22.3519L42.1522 16.4536ZM44.1325 36.3011L41.7207 35.1458C41.5858 35.0781 41.4285 35.0781 41.2936 35.1458L38.8818 36.3011H38.8841C38.6818 36.3959 38.466 36.4546 38.2434 36.4749L35.7125 36.6892C35.5597 36.6938 35.4226 36.7772 35.3439 36.9081L33.9503 38.975L33.9526 38.9773C33.8199 39.1781 33.6469 39.3496 33.4446 39.4782L31.3857 40.8772C31.2576 40.9607 31.1766 41.0984 31.1677 41.2518L30.9541 43.7925V43.7948C30.9384 44.0182 30.8799 44.2348 30.781 44.4357L29.6302 46.8501C29.5673 46.9877 29.5673 47.1457 29.6302 47.2833L30.781 49.6977C30.8777 49.8986 30.9361 50.1174 30.9541 50.3386L31.1677 52.8793V52.8816C31.1766 53.0328 31.2576 53.1727 31.3857 53.2562L33.4513 54.6552C33.6536 54.7838 33.8244 54.9553 33.957 55.1561L35.3506 57.223V57.2253C35.4293 57.3539 35.5664 57.4374 35.7193 57.4441L38.2502 57.6585C38.4704 57.6788 38.6885 57.7375 38.8885 57.8322L40.2057 58.4505H40.2844L41.2981 58.9244L41.3003 58.9221C41.433 58.9921 41.5925 58.9921 41.7252 58.9221L42.7389 58.4483H42.8175L44.1347 57.83L44.137 57.8322C44.337 57.7375 44.5506 57.6788 44.7708 57.6585L47.3018 57.4441C47.4546 57.4374 47.5962 57.3561 47.6749 57.2253L49.0685 55.1584V55.1561C49.2011 54.9553 49.3719 54.7838 49.5742 54.6552L51.6331 53.2562H51.6354C51.7635 53.1749 51.8444 53.0328 51.8466 52.8816L52.0647 50.3408L52.0669 50.3386C52.0804 50.1152 52.1388 49.8986 52.2377 49.6977L53.3886 47.2833C53.4538 47.1457 53.4538 46.9877 53.3886 46.8501L52.2377 44.4357C52.1411 44.2348 52.0827 44.0182 52.0669 43.7948L51.8646 41.2518C51.8601 41.0984 51.7815 40.9585 51.6511 40.8772L49.563 39.4782C49.3607 39.3496 49.1898 39.1781 49.0572 38.9773L47.6704 36.9081C47.5917 36.7773 47.4546 36.6938 47.3017 36.6892L44.764 36.4749C44.5438 36.4546 44.3302 36.3959 44.1302 36.3011L44.1325 36.3011ZM39.0436 59.4367L36.0743 66.0641L33.6356 63.4241C33.4872 63.2436 33.2557 63.151 33.0264 63.1804L29.2637 63.6249L32.7432 55.8561L34.193 57.9997C34.5121 58.4735 35.0291 58.7759 35.5978 58.8255L38.2164 59.0512L39.0391 59.4393L39.0436 59.4367ZM50.2642 55.8557L53.7504 63.6246L49.9877 63.1801C49.7584 63.1507 49.5269 63.2432 49.3786 63.4238L46.9398 66.0638L43.9705 59.4364L44.7932 59.0483L47.4118 58.8226V58.8249C47.9782 58.7775 48.493 58.4729 48.8099 57.999L50.2642 55.8557ZM42.3005 33.9049L44.7909 35.0602L47.4095 35.2859H47.4118C47.9782 35.3332 48.4929 35.6356 48.8098 36.1117L50.2663 38.2553L52.3949 39.7107C52.8692 40.0266 53.1726 40.5434 53.2176 41.1143L53.4468 43.743L54.5977 46.2432C54.8404 46.7486 54.8404 47.3376 54.5977 47.843L53.4468 50.3431L53.2176 52.9719V52.9742C53.1704 53.5428 52.8669 54.0595 52.3949 54.3777L51.4216 55.0411L55.508 64.1507H55.5058C55.6047 64.3786 55.5732 64.6426 55.4271 64.8411C55.281 65.042 55.0382 65.148 54.7932 65.1209L50.1899 64.5433L47.2612 67.761C47.1061 67.9415 46.8678 68.0295 46.6341 67.9911C46.4003 67.9528 46.2025 67.7971 46.1103 67.576L42.7208 60.0214L42.3005 60.2109C41.8015 60.4592 41.2126 60.4592 40.7136 60.2109L40.2933 60.0214L36.9037 67.576C36.8116 67.7971 36.6138 67.9528 36.38 67.9911C36.1463 68.0295 35.908 67.9415 35.7529 67.761L32.8174 64.5906L28.2141 65.1683C27.9691 65.1954 27.7263 65.0893 27.5802 64.8885C27.4341 64.6877 27.4071 64.4237 27.5083 64.198L31.5946 55.0884L30.6169 54.4251L30.6146 54.4228C30.1449 54.1046 29.8437 53.5879 29.7965 53.0193L29.5672 50.3905L28.4164 47.8904C28.1691 47.3849 28.1691 46.7937 28.4164 46.2905L29.5672 43.7904L29.7965 41.1616V41.1594C29.8414 40.5907 30.1426 40.074 30.6146 39.7558L32.75 38.3004L34.2064 36.1568H34.2042C34.5211 35.683 35.0358 35.3783 35.6023 35.331L38.2209 35.0602L40.7113 33.9049H40.7136C41.2148 33.6612 41.7992 33.6612 42.3005 33.9049ZM43.2333 44.9843C43.4895 44.7045 43.9233 44.6842 44.202 44.9414C44.483 45.1987 44.501 45.6341 44.247 45.914L41.3295 49.1429C41.1968 49.2919 41.008 49.3776 40.8102 49.3776C40.6124 49.3776 40.4236 49.2919 40.2933 49.1429L38.7221 47.1911C38.6052 47.0512 38.549 46.8707 38.5647 46.6879C38.5805 46.5051 38.6681 46.3382 38.8075 46.2208C38.9514 46.1057 39.1334 46.0516 39.3155 46.0696C39.4976 46.0899 39.6661 46.1802 39.7808 46.3246L40.8686 47.6311L43.2333 44.9843ZM46.0406 42.4887C47.8838 44.3389 48.4345 47.1212 47.4387 49.5401C46.4407 51.9567 44.0896 53.534 41.4843 53.534C38.877 53.534 36.5281 51.9567 35.5299 49.5401C34.5319 47.1212 35.0827 44.3389 36.9258 42.4887C39.4455 39.9682 43.5209 39.9682 46.0406 42.4887ZM41.507 39.2145C44.6718 39.2145 47.5264 41.128 48.7377 44.0636C49.9492 47.0015 49.2771 50.3797 47.0384 52.6268C44.7997 54.8738 41.4326 55.5444 38.5085 54.3259C35.5842 53.1074 33.6781 50.2417 33.6804 47.0648C33.6849 42.7279 37.1867 39.2145 41.507 39.2145Z"
                      fill="white"
                    />
                  </svg>
                </div>
                <h4>Premium Styles and Themes</h4>
                <p>
                  Pro plan unlocks an extended library of garden styles and visual
                  themes for your AI landscape generations — tropical, Mediterranean,
                  Japanese zen, contemporary minimalist, English cottage, edible kitchen
                  garden, and more — so your garden plan matches your exact aesthetic
                  vision.
                </p>
              </div>
            </PricingFeaturesSlider>
          </div>
        </section>

        <Testimonials
          title="What Gardenova Users Say About the Value"
          subtitle="We ran a closed beta with gardeners across India. Here is what they experienced in their own words."
        />

        <FaqSection
          title="Everything You Want to Know About Gardenova Pricing"
          items={pricingFaq}
          radioName="pricing-faq"
        />

        <section className="premium">
          <div className="pricing-container">
            <div className="premiun-inner">
              <div className="premium-left-content">
                <h2>
                  Join Early Access and Get 3 Months <br /> of Premium Free
                </h2>
                <p>
                  Gardenova has not launched yet. Join the early access waitlist today
                  and unlock exclusive launch benefits — including completely free
                  access to our premium features for your first 3 months, no credit card
                  required.
                </p>
                <div className="inner-content">
                  <h4>What early access members receive</h4>
                  <div className="premium-card-parent">
                    <div className="premium-cards">
                      <p>
                        <svg
                          width={40}
                          height={40}
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="39.3727"
                            height="40.0049"
                            rx="15.1607"
                            fill="url(#paint0_linear_269_648)"
                          />
                          <path
                            d="M16.3394 10.5039C14.9013 10.5039 13.7247 11.6192 13.7247 12.9916C13.7247 13.7325 14.0678 14.3991 14.6104 14.8546H10.9868C10.446 14.8546 10 15.2844 10 15.8058V18.1508C10 18.6516 10.4105 19.0669 10.923 19.0994V29.1639C10.923 29.9006 11.5498 30.5039 12.314 30.5039H27.6886C28.4529 30.5039 29.0797 29.9006 29.0797 29.1639L29.077 19.1011C29.5886 19.0687 30 18.6533 30 18.1526V15.8066C30 15.2853 29.554 14.8555 29.0132 14.8555H25.3887C25.9304 14.3991 26.2744 13.7334 26.2744 12.9925C26.2744 11.6192 25.0979 10.5048 23.6597 10.5048C22.9761 10.5048 22.3777 10.8235 21.8883 11.2628C21.3989 11.7012 20.9999 12.2661 20.6763 12.8241C20.389 13.3215 20.1612 13.8163 19.998 14.2128C19.834 13.8163 19.607 13.3207 19.3189 12.8241C18.9961 12.2661 18.5972 11.7012 18.1069 11.2619C17.6175 10.8227 17.0217 10.5039 16.339 10.5039L16.3394 10.5039ZM16.3394 11.1278C16.8137 11.1278 17.2544 11.3482 17.6684 11.72C18.0825 12.0909 18.4531 12.6053 18.7554 13.1284C19.2457 13.9761 19.4133 14.5384 19.5126 14.8307C19.017 14.8367 17.4326 14.8555 16.3386 14.8555C15.2454 14.8555 14.3721 14.0231 14.3721 12.9925C14.3721 11.9618 15.2454 11.1286 16.3386 11.1286L16.3394 11.1278ZM23.6601 11.1278C24.7533 11.1278 25.6275 11.961 25.6275 12.9916C25.6275 14.0222 24.7533 14.8546 23.6601 14.8546C22.5661 14.8546 20.9816 14.8358 20.4862 14.8298C20.5855 14.5384 20.753 13.9753 21.2433 13.1284C21.5456 12.6054 21.9171 12.0909 22.3312 11.72C22.7452 11.3491 23.185 11.1278 23.6593 11.1278L23.6601 11.1278ZM10.9851 15.4803H17.6649V18.4817H10.9851C10.7919 18.4817 10.6456 18.3389 10.6456 18.1526V15.8067C10.6456 15.6204 10.7919 15.4803 10.9851 15.4803ZM18.3129 15.4803H21.6855V29.8827H18.3129V15.4803ZM22.3328 15.4803H29.0126C29.2058 15.4803 29.3521 15.6204 29.3521 15.8067V18.1518C29.3521 18.3381 29.2058 18.4808 29.0126 18.4808L28.7528 18.4817H22.3329L22.3328 15.4803ZM11.5685 19.1036H17.6656V29.8827H12.3122C11.8982 29.8827 11.5684 29.5656 11.5684 29.1665L11.5685 19.1036ZM22.3328 19.1036H28.4299V29.1664C28.4299 29.5655 28.1001 29.8825 27.6861 29.8825H22.3327L22.3328 19.1036Z"
                            fill="white"
                            stroke="white"
                            strokeWidth="0.8"
                          />
                          <defs>
                            <linearGradient
                              id="paint0_linear_269_648"
                              x1={0}
                              y1="20.0024"
                              x2="39.3727"
                              y2="20.0024"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#004A24" />
                              <stop offset={1} stopColor="#00B056" />
                            </linearGradient>
                          </defs>
                        </svg>
                        3 months of premium features at no cost
                      </p>
                    </div>
                    <div className="premium-cards">
                      <p>
                        <svg
                          width={40}
                          height={40}
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="39.3727"
                            height="40.0049"
                            rx="15.1607"
                            fill="url(#paint0_linear_269_648)"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12.9985 29.5512C13.1743 29.3754 13.4591 29.3754 13.6349 29.5512C13.8107 29.727 13.8107 30.0118 13.6349 30.1876L11.4503 32.3721C11.2745 32.5479 10.9897 32.5479 10.8139 32.3721C10.6382 32.1963 10.6382 31.9115 10.8139 31.7357L12.9985 29.5512ZM15.1971 16.4594L12.123 16.4125L9.00669 21.5539L12.3397 20.1241C13.289 18.7869 14.2419 17.5657 15.1971 16.4594ZM12.4676 21.0463L12.8543 21.6218L12.6985 22.2804L11.6027 23.3761C11.3366 23.6433 11.203 23.9938 11.203 24.3442C11.203 24.6934 11.3366 25.0438 11.6027 25.311L11.6038 25.3122L11.6027 25.3134L14.6884 28.3991C14.6978 28.4084 14.7072 28.4178 14.7177 28.426C14.9802 28.6745 15.3189 28.7999 15.6565 28.7999C16.0057 28.7999 16.3561 28.6663 16.6234 28.4002L16.6245 28.3991L16.6257 28.4002L17.4613 27.5646C17.4719 27.5541 17.4824 27.5424 17.4918 27.5318C17.5492 27.4685 17.5973 27.3982 17.6348 27.3256L18.3813 27.1486L18.9556 27.5354L17.5891 30.6786C17.5082 30.865 17.5024 31.0595 17.5551 31.24C17.6067 31.417 17.7145 31.5775 17.861 31.6947C18.0086 31.8131 18.1821 31.8799 18.3602 31.8916H18.3614C18.5372 31.9033 18.7177 31.8599 18.8806 31.7615L24.0116 28.6512C24.0222 28.6454 24.0327 28.6407 24.0433 28.6336C24.1698 28.5575 24.2718 28.4555 24.3445 28.3336C24.3515 28.3231 24.3574 28.3125 24.3644 28.302C24.437 28.1696 24.4745 28.0195 24.4722 27.859L24.4148 24.0338C26.4095 22.2067 27.9824 20.3691 29.1333 18.5233C31.0916 15.3825 31.8346 12.2149 31.3623 9.02121C31.3319 8.81612 31.169 8.66494 30.9732 8.64034C27.7831 8.17039 24.6187 8.91457 21.4814 10.8717C19.639 12.0202 17.8061 13.5883 15.9825 15.5772L12.1326 15.5186C11.9709 15.5162 11.8197 15.5537 11.6873 15.6264C11.6767 15.6323 11.665 15.6393 11.6556 15.6463C11.5361 15.719 11.4341 15.8209 11.3579 15.9475L8.22869 21.1075C8.13024 21.2704 8.08688 21.4497 8.0986 21.6267V21.6279C8.11032 21.806 8.17595 21.9795 8.29549 22.1271C8.41386 22.2736 8.57325 22.3814 8.75021 22.433C8.92952 22.4857 9.12407 22.4799 9.30924 22.4013L12.4676 21.0463ZM30.5182 9.48397C30.701 11.0134 30.5815 12.5405 30.1608 14.0652C29.6814 14.023 29.2068 13.907 28.7556 13.716C28.2235 13.491 27.7219 13.1581 27.2824 12.7198C26.8429 12.2804 26.5112 11.7788 26.2862 11.2467C26.0952 10.7955 25.9792 10.322 25.937 9.84154C27.4617 9.42199 28.9887 9.30231 30.5182 9.48397ZM25.065 10.1168C25.1271 10.6219 25.2595 11.12 25.4599 11.5958C25.7318 12.238 26.128 12.8381 26.646 13.3573C27.1652 13.8764 27.764 14.2714 28.4074 14.5433C28.8832 14.7448 29.3813 14.8761 29.8865 14.9382C29.5208 15.9754 29.0157 17.0125 28.3711 18.0473C26.5405 20.983 23.586 23.9093 19.5087 26.8252L18.7457 26.3119C18.6414 26.2298 18.5019 26.1947 18.3637 26.2275L17.6359 26.3998L15.9377 24.7016L18.8852 21.7542C19.061 21.5784 19.061 21.2936 18.8852 21.1178C18.7094 20.942 18.4246 20.942 18.2488 21.1178L15.3013 24.0652L13.6031 22.3671L13.7754 21.6381H13.7742C13.8023 21.5209 13.7824 21.3932 13.7109 21.2854L13.1788 20.4931C16.0947 16.4159 19.0212 13.4614 21.957 11.6309C22.9918 10.9864 24.0279 10.4813 25.065 10.1168ZM23.5309 24.8177L23.5766 27.8646C23.5672 27.8705 23.5578 27.8775 23.5484 27.8834L18.4351 30.982L19.8778 27.6641C21.2104 26.7183 22.428 25.7693 23.5309 24.8177ZM16.8331 26.8709C16.8378 26.878 16.8402 26.8862 16.8402 26.8955H16.8378C16.8378 26.9049 16.8355 26.9155 16.8308 26.9225L15.9893 27.7639L15.9905 27.7651C15.9002 27.8554 15.7795 27.9011 15.6576 27.9011C15.5439 27.9011 15.4303 27.8612 15.3424 27.7815L15.326 27.7651L12.239 24.677L12.2378 24.6782C12.1476 24.588 12.1031 24.4673 12.1031 24.3454C12.1031 24.2247 12.1488 24.104 12.239 24.0137L13.1063 23.1465L14.9814 25.0216L16.8331 26.8709ZM24.9653 15.0379C25.5325 15.6063 25.8173 16.3517 25.8173 17.0982H25.8196C25.8196 17.8436 25.5348 18.5901 24.9664 19.1585C24.3969 19.7269 23.6515 20.0117 22.9061 20.0117V20.0093C22.1595 20.0093 21.4142 19.7257 20.8458 19.1574C20.2774 18.589 19.9926 17.8424 19.9926 17.0971C19.9926 16.3529 20.2774 15.6076 20.8458 15.0391L20.8469 15.038L20.8458 15.0368C21.4142 14.4684 22.1607 14.1836 22.9061 14.1836C23.6515 14.1836 24.3969 14.4684 24.9653 15.0379ZM24.9207 17.0982H24.9184C24.9184 17.6139 24.7215 18.1295 24.3289 18.5221C23.9363 18.9147 23.4207 19.1116 22.905 19.1116V19.114C22.3905 19.114 21.876 18.9171 21.481 18.5221C21.0884 18.1295 20.8915 17.6139 20.8915 17.0982C20.8915 16.5825 21.0884 16.0669 21.4799 15.6731L21.481 15.6743C21.8736 15.2817 22.3893 15.0848 22.905 15.0848C23.4207 15.0848 23.9363 15.2817 24.3289 15.6743C24.7239 16.0681 24.9207 16.5837 24.9207 17.0982ZM11.4068 27.9597L7.77826 31.5881C7.60246 31.7639 7.60246 32.0487 7.77826 32.2245C7.95406 32.4003 8.23886 32.4003 8.41464 32.2245L12.0431 28.5961C12.2189 28.4203 12.2189 28.1355 12.0431 27.9597C11.8673 27.784 11.5825 27.784 11.4068 27.9597ZM9.81638 26.3682C9.99218 26.1924 10.277 26.1924 10.4528 26.3682C10.6286 26.544 10.6286 26.8288 10.4528 27.0046L8.26823 29.1891C8.09243 29.3649 7.80763 29.3649 7.63185 29.1891C7.45605 29.0133 7.45605 28.7285 7.63185 28.5527L9.81638 26.3682Z"
                            fill="white"
                            stroke="white"
                            strokeWidth="0.5"
                          />
                          <defs>
                            <linearGradient
                              id="paint0_linear_269_648"
                              x1={0}
                              y1="20.0024"
                              x2="39.3727"
                              y2="20.0024"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#004A24" />
                              <stop offset={1} stopColor="#00B056" />
                            </linearGradient>
                          </defs>
                        </svg>
                        First access the moment we go live
                      </p>
                    </div>
                    <div className="premium-cards">
                      <p>
                        <svg
                          width={40}
                          height={40}
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="39.3727"
                            height="40.0049"
                            rx="15.1607"
                            fill="url(#paint0_linear_269_648)"
                          />
                          <path
                            d="M25.3757 17.8536H24.7254V15.3454C24.7254 12.3495 22.5656 10.0039 19.4768 10.0039C16.388 10.0039 14.2746 12.396 14.2746 15.3454V17.8304C14.2746 17.8536 14.2746 17.8536 14.2746 17.8304H13.6243C12.1844 17.8304 11.0232 18.9916 11 20.4547V28.3045C11 29.7443 12.1612 30.9055 13.6243 30.9288H25.3757C26.8156 30.9288 27.9768 29.7676 28 28.3045V20.4547C28 19.0148 26.8156 17.8536 25.3757 17.8536ZM15.5751 17.8536V15.3454C15.5751 13.1159 17.1079 11.3045 19.4768 11.3045C21.8224 11.3045 23.4249 13.0695 23.4249 15.3454V17.8304C23.4249 17.8536 23.4249 17.8536 23.4249 17.8304H15.5751C15.5751 17.8536 15.5751 17.8536 15.5751 17.8536ZM26.6762 28.3045C26.6762 29.0244 26.0956 29.605 25.3757 29.605H13.6243C12.9044 29.605 12.3238 29.0244 12.3238 28.3045V20.4547C12.3238 19.7348 12.9044 19.1542 13.6243 19.1542H25.3757C26.0956 19.1542 26.6762 19.7348 26.6762 20.4547V28.3045ZM20.8005 23.079C20.8005 23.5667 20.5451 23.9848 20.1503 24.217V26.3536C20.1503 26.7252 19.8484 27.0039 19.5 27.0039C19.1284 27.0039 18.8497 26.702 18.8497 26.3536V24.217C18.4549 23.9848 18.1995 23.5667 18.1995 23.079C18.1995 22.3591 18.7801 21.7785 19.5 21.7785C20.2199 21.7553 20.8005 22.3359 20.8005 23.079Z"
                            fill="white"
                          />
                          <defs>
                            <linearGradient
                              id="paint0_linear_269_648"
                              x1={0}
                              y1="20.0024"
                              x2="39.3727"
                              y2="20.0024"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#004A24" />
                              <stop offset={1} stopColor="#00B056" />
                            </linearGradient>
                          </defs>
                        </svg>
                        Locked-in early adopter pricing before rates change
                      </p>
                    </div>
                    <div className="premium-cards">
                      <p>
                        <svg
                          width={40}
                          height={40}
                          viewBox="0 0 40 40"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="39.3727"
                            height="40.0049"
                            rx="15.1607"
                            fill="url(#paint0_linear_269_648)"
                          />
                          <path
                            d="M21.9089 9.3579C16.5508 9.3579 12.1917 13.717 12.1917 19.0751V27.8954H11.6569C10.2515 27.8954 9.10847 26.7524 9.10847 25.347V15.0819H9.68752C10.8939 15.0819 11.875 14.1007 11.875 12.8944V11.1914C11.875 9.98507 10.8939 9.00391 9.68752 9.00391C8.48117 9.00391 7.5 9.98507 7.5 11.1914V25.348C7.5 27.6401 9.36482 29.5048 11.6568 29.5048H12.3514C12.6701 30.2839 13.4341 30.8358 14.3258 30.8358H15.7343C16.9547 30.8358 17.9469 29.8426 17.9469 28.6231V24.5255C17.9469 23.7243 17.5126 22.9844 16.814 22.5934L13.9167 20.9748C13.8785 20.9537 13.8393 20.9356 13.8001 20.9216V19.0778C13.8001 14.6073 17.4373 10.9691 21.9088 10.9691C26.3803 10.9691 30.0175 14.6063 30.0175 19.0778V20.9216C29.9773 20.9356 29.9391 20.9537 29.9009 20.9748L27.0036 22.5934C26.3039 22.9844 25.8697 23.7243 25.8697 24.5255V28.6231C25.8697 29.8436 26.8629 30.8358 28.0823 30.8358H29.4908C30.6679 30.8358 31.626 29.8778 31.626 28.7006V19.076C31.626 13.7179 27.2669 9.3588 21.9088 9.3588L21.9089 9.3579ZM9.10857 11.1905C9.10857 10.8709 9.36793 10.6115 9.68762 10.6115C10.0073 10.6115 10.2667 10.8709 10.2667 11.1905V12.8935C10.2667 13.2132 10.0073 13.4726 9.68762 13.4726H9.10857V11.1895V11.1905ZM16.0301 23.996C16.2211 24.1026 16.3398 24.3056 16.3398 24.5238V28.6214C16.3398 28.9552 16.0683 29.2256 15.7356 29.2256H14.3271C14.0366 29.2256 13.8004 28.9893 13.8004 28.6988V22.7495L16.0301 23.996ZM30.0169 28.6997C30.0169 28.9902 29.7806 29.2265 29.4901 29.2265H28.0816C27.7479 29.2265 27.4775 28.955 27.4775 28.6223V24.5247C27.4775 24.3055 27.5961 24.1035 27.7871 23.9969L30.0168 22.7503L30.0169 28.6997Z"
                            fill="white"
                          />
                          <path
                            d="M26.9781 17.5148C27.1821 17.3017 27.2525 16.9921 27.161 16.7116C27.0696 16.4311 26.8313 16.2221 26.5408 16.1688L23.8928 15.6842L22.6141 13.3167C22.4734 13.0574 22.2019 12.8945 21.9064 12.8945C21.6108 12.8945 21.3394 13.0564 21.1986 13.3167L19.9199 15.6842L17.273 16.1688C16.9825 16.222 16.7442 16.4301 16.6527 16.7116C16.5612 16.9931 16.6316 17.3017 16.8357 17.5148L18.6925 19.4631L18.3346 22.1311C18.2954 22.4246 18.42 22.7152 18.6593 22.8891C18.8985 23.063 19.2132 23.0912 19.4796 22.9635L21.9064 21.7994L24.3332 22.9635C24.4437 23.0168 24.5624 23.0429 24.681 23.0429C24.8479 23.0429 25.0138 22.9906 25.1535 22.8891C25.3927 22.7152 25.5174 22.4246 25.4782 22.1311L25.1213 19.4631L26.9781 17.5148ZM23.6909 18.6317C23.523 18.8076 23.4436 19.0519 23.4757 19.2932L23.6869 20.8675L22.2553 20.1809C22.1457 20.1276 22.0261 20.1014 21.9075 20.1014C21.7889 20.1014 21.6692 20.1276 21.5596 20.1809L20.1281 20.8675L20.3392 19.2932C20.3714 19.0509 20.293 18.8076 20.1241 18.6317L19.0283 17.4827L20.5905 17.1972C20.8298 17.1529 21.0369 17.0031 21.1535 16.788L21.9075 15.3907L22.6614 16.788C22.7771 17.0032 22.9841 17.153 23.2244 17.1972L24.7866 17.4827L23.6909 18.6317Z"
                            fill="white"
                          />
                          <defs>
                            <linearGradient
                              id="paint0_linear_269_648"
                              x1={0}
                              y1="20.0024"
                              x2="39.3727"
                              y2="20.0024"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#004A24" />
                              <stop offset={1} stopColor="#00B056" />
                            </linearGradient>
                          </defs>
                        </svg>
                        Priority support from our founding <br />
                        team
                      </p>
                    </div>
                  </div>
                  <a href="" className="premium-button">
                    {" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M11.5156 3.8457C11.6454 3.34691 12.3546 3.34692 12.4844 3.8457L13.8457 9.08008C13.9826 9.60623 14.3938 10.0174 14.9199 10.1543L20.1543 11.5156C20.6531 11.6454 20.6531 12.3546 20.1543 12.4844L14.9199 13.8457C14.3938 13.9826 13.9826 14.3938 13.8457 14.9199L12.4844 20.1543C12.3546 20.6531 11.6454 20.6531 11.5156 20.1543L10.1543 14.9199C10.0174 14.3938 9.60623 13.9826 9.08008 13.8457L3.8457 12.4844C3.34691 12.3546 3.34692 11.6454 3.8457 11.5156L9.08008 10.1543C9.60623 10.0174 10.0174 9.60623 10.1543 9.08008L11.5156 3.8457Z"
                        stroke="white"
                      />
                      <path
                        d="M17 5H19M19 5H21M19 5V3M19 5V7"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx={5} cy={19} r="1.5" stroke="white" />
                    </svg>
                    Get Early Access — It's Free See All Features
                  </a>
                  <p className="premium-footer">
                    No credit card. No commitment. Just early access to a{" "}
                    <span>smarter way to garden.</span>
                  </p>
                </div>
              </div>
              <div className="premium-right-content">
                <div className="premium-right-inner">
                  <img src={premium} alt="" />
                </div>
              </div>
            </div>
          </div>
        </section>



        <DownloadCTA />
      </main>

      <Footer />
    </div>
  );
}
