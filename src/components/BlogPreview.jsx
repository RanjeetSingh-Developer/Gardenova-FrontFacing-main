import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader, fadeUp, stagger } from "./common";
import { IMG } from "../images";
import stories  from "../assets/stories-1.png";
import plantCare from "../assets/Plant-Care.jpg";
import beginners from "../assets/Beginners.jpg";

const posts = [
  {
    img: stories,
    tag: "AI Gardening",
    title: "How AI Is Changing Home Garden Planning and Plant Care",
    excerpt:
      "Discover how AI-powered garden planning and plant tracking is making expert-level gardening accessible to every plant lover, not just those with years of experience or expensive consultants.",
  },
  {
    img: plantCare,
    tag: "Plant Care",
    title: "Why Your Plants Keep Dying and the Simple Fix Most Gardeners Miss",
    excerpt:
      "The most common reason plants die in home gardens is inconsistent care, specifically watering at the wrong time or amount. Here is exactly how to fix it once and for all.",
  },
  {
    img: beginners,
    tag: "Beginners",
    title: "The Perfect Starter Garden for Indian Homes — 8 Plants That Actually Thrive",
    excerpt:
      "New to gardening and not sure where to start? These eight low-maintenance plants are beautiful, resilient, and perfectly suited to Indian homes and climates.",
  },
];

export default function BlogPreview() {
  return (
    <section id="blog" className="section section-mint leaf-pattern blog-download-section">
      <div className="container">
        <SectionHeader
          title="Gardening Tips, Plant Care Guides and Growing Stories"
          subtitle="Expert gardening advice, AI plant care tips, and seasonal guides written for real gardeners by people who love what they grow."
          align="left"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="row g-4 mt-3"
        >
          {posts.map((p) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              className="col-12 col-md-6 col-lg-4"
            >
              <div className="blog-card">
                <div className="b-img">
                   <img src={p.img} alt="" />
                </div>
                <div className="b-body">
                  <span className="chip chip-mint">{p.tag}</span>
                  <h4>{p.title}</h4>
                  <p>{p.excerpt}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="text-center mt-5">
          <a href="/blog" className="btn-view-all">
            View All Gardening Guides <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
