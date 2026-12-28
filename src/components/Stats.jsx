import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Leaf, MapPin, Timer } from "lucide-react";
import { SplitHeader } from "./common";

const stats = [
  { Icon: Users, value: 10, suffix: "k+", label: "gardeners already using Gardenova", format: "text" },
  { Icon: Leaf, value: 10000, suffix: "+", label: "Plant Species in Our Library" },
  { Icon: MapPin, value: 25, suffix: "+", label: "Cities Covered" },
  { Icon: Timer, value: 3, suffix: " Mins", label: "Average Garden Setup Time", format: "text" },
];

function Counter({ to, suffix, format }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const duration = 1400;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  const display =
    format === "text" && to === 10
      ? `${n}k${suffix.replace("k", "")}`
      : format === "text" && to === 3
        ? `${n}${suffix}`
        : `${n.toLocaleString()}${suffix}`;

  return <span ref={ref}>{display}</span>;
}

export default function Stats() {
  return (
    <section className="section section-mint stats-band leaf-pattern">
      <div className="container">
        <SplitHeader
          title="Trusted by Gardeners Everywhere"
          subtitle="Plan Better. Grow Smarter. Garden Happier."
          className="mb-4"
        />

        <div className="row g-3 g-md-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="col-xl-3 col-lg-3 col-md-6 col-sm-6 col-12"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <motion.div className="stat-tile position-relative">
                <span className="icon-tile">
                  <s.Icon size={20} />
                </span>
                <div className="stat-num">
                  <Counter to={s.value} suffix={s.suffix} format={s.format} />
                </div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
