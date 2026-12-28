import { motion } from "framer-motion";
import { AppStoreBtn, PlayStoreBtn } from "./common";
import newsletter from "../assets/newsletter.png";

export default function DownloadCTA({ className = "" }) {
  return (
    <section
      id="download"
      className={`section section-mint leaf-pattern blog-download-section about-download-section ${className}`.trim()}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="cta-banner"
        >
          <div className="cta-banner-copy">
            <h2>Download the Free Gardening App and Start Growing Today</h2>
            <p>
             
              Get premium features completely free for your first 3 months and
              early access to the most advanced AI garden planning tools.
            </p>

            <div className="d-flex flex-wrap gap-2 mt-3">
              <AppStoreBtn variant="light" />
              <PlayStoreBtn variant="light" />
            </div>

            <p className="cta-note cta-note-italic">
              
            </p>
          </div>

          <div className="cta-banner-visual">
            <img src={newsletter} alt="" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
