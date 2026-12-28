import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SplitHeader, fadeUp, stagger } from "./common";

const steps = [
  {
    n: "01",
    title: "Snap Your Space",
    body: "Take a photo of any outdoor space, empty or already planted. Our AI-powered plant identifier analyzes what you have in front of you right now. No preparation needed.",
  },
  {
    n: "02",
    title: "AI Analyzes Your Space",
    body: "Our AI-powered garden design app analyzes your space dimensions, sunlight direction, existing plants, and style preferences. It cross-references your local climate, soil conditions, and thousands of real-world garden designs to create a plan suited to your exact environment.",
    offset: true,
  },
  {
    n: "03",
    title: "See It, Build It, Love It",
    body: "Get a visual preview of your future garden with specific plant placements, decor suggestions, pathway ideas, and a complete care plan you can follow from day one.",
  },
];

const benefits = [
  "Know which plants thrive in your space before buying a single one.",
  "Plan a new garden from scratch or redesign what you already have.",
  "Visualize layouts, pathways, and raised beds before committing.",
  "Share your garden plan and build it with someone you love.",
  "Get an AI maintenance score before you build.",
];

export default function AIGardenVision() {
  return (
    <section id="ai-vision" className="section section-mint leaf-pattern ">
      <div className="container">
        <SplitHeader
          title="See Your Garden's Future Before You Plant a Single Seed"
          subtitle="Gardenova's AI Landscape Design lets you photograph any space, from an empty backyard or apartment balcony to a rooftop terrace or existing garden. As an AI-powered garden design app, Gardenova instantly generates a complete, personalized garden design plan tailored to your space, including layout ideas, plant recommendations, and design suggestions."
          className="mb-4"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="row g-4 align-items-end"
        >
          {steps.map((s) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              className={`col-lg-4 ${s.offset ? "vision-card-offset" : ""}`}
            >
              <div className={`priority-card vision-card ${s.n === "01" || s.n === "02" || s.n === "03" ? "vision-card-snap" : ""}`}>
                <span className="step-no">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="vision-benefits mt-4"
        >
          <div className="row g-3">
            {benefits.map((item) => (
              <div key={item} className="col-md-6">
                <div className="vision-benefit-item">
                  <span className="vision-check">
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M0 8.5C0 6.24566 0.895533 4.08365 2.48959 2.48959C4.08365 0.895533 6.24566 0 8.5 0C10.7543 0 12.9163 0.895533 14.5104 2.48959C16.1045 4.08365 17 6.24566 17 8.5C17 10.7543 16.1045 12.9163 14.5104 14.5104C12.9163 16.1045 10.7543 17 8.5 17C6.24566 17 4.08365 16.1045 2.48959 14.5104C0.895533 12.9163 0 10.7543 0 8.5ZM8.01493 12.138L12.9087 6.02027L12.0247 5.31307L7.85173 10.5275L4.896 8.0648L4.17067 8.9352L8.01493 12.138Z" fill="white" />
                    </svg>
                  </span>
                  <p>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
