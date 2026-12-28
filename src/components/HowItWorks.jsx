import { motion } from "framer-motion";
import {
  Check,
} from "lucide-react";
import { SectionHeader, fadeUp, stagger } from "./common";
import work  from "../assets/work-mobile.png";
import track  from "../assets/track.png";

const steps = [
  {
    n: "01",
    title: "Download and Set Up Your Garden",
    body: "Sign up using email, Google, or Apple. Tell us your garden type, location, sunlight, and soil conditions. The more you share, the smarter every suggestion and reminder becomes from day one.",
  },
  {
    n: "02",
    title: "Let AI Identify, Diagnose, and Design",
    body: "Snap a photo of your space and watch our AI generate a fully personalized garden plan with plant placements, climate-matched recommendations, and a seasonal care schedule built around your specific environment.",
  },
  {
    n: "03",
    title: "Track Every Plant and Grow with Confidence",
    body: "Add your plants and let Gardenova’s plant identifier help manage their care. Get individual watering reminders, feeding alerts, plant health tracking, and seasonal tips, all adjusted automatically throughout the year.",
  },
];

const tracking = [
  "When to water each plant",
  "When to feed and which fertilizer to use",
  "Plant health alerts before problems grow",
  "Seasonal care adjustments as weather changes",
  "Growth tracking over time for every plant",
];

export default function HowItWorks() {
  return (
    <section className="section section-mint leaf-pattern cus_how_it_works">
      <div className="container">
        <SectionHeader
          title="How Gardenova Works in 3 Simple Steps"
          subtitle="From first-time plant parents to passionate garden enthusiasts, get started and see real results within minutes of downloading the app."
          align="left"
        />

        <div className="row align-items-center g-5 mt-3">
          <div className="col-lg-5 order-lg-1 order-2">
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="how-phone-panel"
            >
              <PhoneMockup variant="setup" />
            </motion.div> */}
            <img src={work} alt="" />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="col-lg-7 order-lg-2 order-1"
          >
            <motion.div className="how-steps-rail">
              {steps.map((s) => (
                <motion.div key={s.title} variants={fadeUp} className="how-step">
                  <span className="how-step-no">{s.n}</span>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="tracking-panel mt-5"
        >
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-5">
              <h3 className="tracking-panel-title">Track plant health:</h3>
              <ul className="tracking-checklist">
                {tracking.map((item) => (
                  <li key={item}>
                    <span className="tracking-check">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-lg-7">
              <div className="sprouts-shot h-100">
                <img src={track} alt="" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
