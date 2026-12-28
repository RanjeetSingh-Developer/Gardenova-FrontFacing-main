import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { fadeUp, stagger, AppStoreBtn, PlayStoreBtn } from "./common";
import PhoneMockup from "./PhoneMockup";
import { IMG } from "../images";
import banner from "../assets/banner.png";
import mobile  from "../assets/mobile.png";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <motion.div
        className="hero-bg"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <img src={banner} alt="" />
        
      </motion.div>
      <div className="hero-swoosh" aria-hidden />

      <motion.div
        className="container position-relative"
        style={{ zIndex: 2 }}
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp} className="row  g-3">
          <motion.div className="col-lg-7">
            <motion.h1 variants={fadeUp} className="hero-h1">
              <span className="hero-h1-line">Gardenova is the all-in-one AI plant identifier and garden design app.</span>
                {/* <span className="hero-phrase">Snap a photo to identify any plant, catch diseases early, redesign your outdoor space,</span>  */}
              {/* <span className="hero-h1-line">and never miss a watering day again.</span> */}
            </motion.h1>

            <motion.p variants={fadeUp} className="hero-sub">
              “Gardenova is the all-in-one AI plant identifier and garden design app. 
              Snap a photo to identify any plant, catch diseases early,
              redesign your outdoor space, and never miss a watering day again.”
            </motion.p>

            <motion.div variants={fadeUp} className="d-flex flex-wrap gap-2 mb-3">
              {/* <a href="/contact" className="btn-brand btn-brand-gradient"> */}
                {/* <Sparkles size={16} /> Get Early Vision */}
                {/* <ArrowRight size={16} /> */}
              {/* </a> */}
            </motion.div>

            <motion.div variants={fadeUp} className="d-flex flex-wrap gap-2">
              <AppStoreBtn variant="light" /> 
              <PlayStoreBtn variant="light" />
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="col-lg-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="phone-wrap hero-phone">
              {/* <div className="phone-glow" /> */}
              <img src={mobile} alt="" />
              {/* <PhoneMockup variant="diagnosis" /> */}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
