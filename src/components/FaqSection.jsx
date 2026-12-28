import { useState } from "react";
import secondLeaf from "../assets/second-leaf.png";
import faqImg from "../assets/faq-img.png";

const SparkleIcon = ({ color = "#00AE54" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path
      d="M11.5156 3.8457C11.6454 3.34691 12.3546 3.34692 12.4844 3.8457L13.8457 9.08008C13.9826 9.60623 14.3938 10.0174 14.9199 10.1543L20.1543 11.5156C20.6531 11.6454 20.6531 12.3546 20.1543 12.4844L14.9199 13.8457C14.3938 13.9826 13.9826 14.3938 13.8457 14.9199L12.4844 20.1543C12.3546 20.6531 11.6454 20.6531 11.5156 20.1543L10.1543 14.9199C10.0174 14.3938 9.60623 13.9826 9.08008 13.8457L3.8457 12.4844C3.34691 12.3546 3.34692 11.6454 3.8457 11.5156L9.08008 10.1543C9.60623 10.0174 10.0174 9.60623 10.1543 9.08008L11.5156 3.8457Z"
      stroke={color}
    />
    <path d="M17 5H19H17ZM21 5H19H21ZM19 5V3V5ZM19 5V7V5Z" fill={color} />
    <path d="M17 5H19M19 5H21M19 5V3M19 5V7" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="5" cy="19" r="1.5" fill={color} stroke="white" />
  </svg>
);

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6 9L12 15L18 9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function FaqSection({
  title,
  items,
  radioName = "site-faq",
  initialVisibleCount,
}) {
  const [showAll, setShowAll] = useState(false);

  const canCollapse =
    typeof initialVisibleCount === "number" &&
    initialVisibleCount > 0 &&
    items.length > initialVisibleCount;

  const visibleItems =
    canCollapse && !showAll ? items.slice(0, initialVisibleCount) : items;

  return (
    <section className="ninth-section site-faq">
      <img src={secondLeaf} alt="" className="nine-leaf" />
      <img src={secondLeaf} alt="" className="nine-leaf2" />

      <div className="faq-container">
        <div className="faq-header">
          <div className="faq-badge">
            <h2>
              <SparkleIcon color="#ffffff" /> FAQ
            </h2>
          </div>
          <h1>{title}</h1>
          <img src={faqImg} alt="" className="faq-img" />
        </div>

        <div className="accordion-container">
          {visibleItems.map((item, index) => (
            <div className="accordion-item" key={item.id}>
              <input
                type="checkbox"
                name={radioName}
                id={item.id}
                defaultChecked={index === 0}
              />
              <label htmlFor={item.id} className="accordion-title">
                {item.question}
                <span>+</span>
              </label>
              <div className="accordion-content">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}

          {canCollapse && (
            <button
              type="button"
              className={`faq-show-more${showAll ? " is-expanded" : ""}`}
              onClick={() => setShowAll((open) => !open)}
              aria-expanded={showAll}
            >
              <span>{showAll ? "Show less" : "Show more"}</span>
              <ArrowIcon />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
