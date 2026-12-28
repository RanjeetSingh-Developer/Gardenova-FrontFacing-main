import { motion } from "framer-motion";
import { SplitHeader, fadeUp, stagger } from "./common";
import PhoneMockup from "./PhoneMockup";
import group  from "../assets/mobile-group.png";

const screens = [
  "plant",
  "login",
  "report",
  "professionals",
  "home",
];

export default function AppScreenshots() {
  return (
    <section className="section section-dark app-showcase leaf-pattern-dark">
      <div className="container">
        <SplitHeader
          title="The Garden Design App Built for the Way You Garden"
          subtitle="Every screen was built around one question. Does this make gardening easier, smarter, and more enjoyable? We think you will agree the answer is yes."
          light
          className="mb-4"
        />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="screens-row screens-row-centered"
      >
        {/* {screens.map((variant) => (
          <motion.div key={variant} variants={fadeUp} className="screen-tile">
            <div className="phone-wrap">
              <PhoneMockup variant={variant} />
            </div>
          </motion.div>
        ))} */}

        <img src={group} alt="" />
      </motion.div>
    </section>
  );
}
