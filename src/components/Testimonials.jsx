import { motion } from "framer-motion";
import { SplitHeader, fadeUp, stagger } from "./common";

const testimonials = [
  {
    body: "Since I started using this app, my stress about taking care of my plants has reduced significantly. I no longer have to worry about when to water each plant or constantly monitor their health. The app reminds me about everything and makes plant care so much easier. Such an awesome and helpful app! Highly recommended for every plant lover!",
    name: "Namandeep Kaur",
    placement: "t1",
  },
  {
    body: "Gardenova is a fantastic app for plant lovers! It makes identifying plants easy and provides helpful information about plant diseases, care, and gardening. The advice is simple, practical, and easy to follow. A very useful tool for beginners and experienced gardeners alike. Highly recommended for anyone who loves growing healthy plants!",
    name: "Vishnu 99",
    placement: "t2",
  },
  {
    body: "Great gardening app! Easy to use, helpful information, and very useful for keeping track of gardening activities. Highly recommended!",
    name: "Hemkrushna Bendewar",
    placement: "t3",
  },
  {
    body: "A simple and useful gardening app. Easy to use, with helpful tips and reminders. Great for plant lovers!",
    name: "Neha Garg",
    placement: "t4",
  },
];

export default function Testimonials({
  title = "What Gardeners Are Saying About Gardenova",
  subtitle = "Real reviews from gardeners using Gardenova to care for their plants every day.",
}) {
  return (
    <section className="section section-mint leaf-pattern cus_testimonials">
      <div className="container">
        <SplitHeader
          title={title}
          subtitle={subtitle}
          serif
          className="mb-4"
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="testimonial-mosaic"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className={`testimonial-card ${t.placement}`}
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={`${t.name}-star-${i}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                  >
                    <path
                      d="M7.60846 0L9.40457 5.52786H15.2169L10.5146 8.94427L12.3107 14.4721L7.60846 11.0557L2.90618 14.4721L4.70229 8.94427L7.15256e-06 5.52786H5.81235L7.60846 0Z"
                      fill="#FFBE40"
                    />
                  </svg>
                ))}
              </div>
              <blockquote>"{t.body}"</blockquote>
              <figcaption>
                <div className="who">
                  <strong>{t.name}</strong>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
