import { motion } from "framer-motion";
import { AppStoreBtn, PlayStoreBtn } from "./common";

export default function BlogInlineCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
      style={{
        background: "linear-gradient(135deg, rgba(1, 175, 85, 0.08) 0%, rgba(1, 175, 85, 0.04) 100%)",
        border: "1px solid rgba(1, 175, 85, 0.2)",
        borderRadius: "12px",
        padding: "24px 28px",
        textAlign: "center",
      }}
    >
      <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: 600, color: "#012411" }}>
        Download Gardenova for Free
      </h3>
      <p style={{ margin: "0 0 16px 0", fontSize: "14px", color: "#555", lineHeight: 1.5 }}>
        Get AI-powered garden care guidance and track your plants' health with ease.
      </p>
      <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
        <AppStoreBtn variant="light" />
        <PlayStoreBtn variant="light" />
      </div>
    </motion.div>
  );
}
