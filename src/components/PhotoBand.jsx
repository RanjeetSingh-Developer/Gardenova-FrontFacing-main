import { motion } from "framer-motion";
import { IMG } from "../images";
import photo from "../assets/garedn-2.png";


export default function PhotoBand() {
  return (
    <section className="photo-band-full" aria-label="Gardening lifestyle">
            <motion.img
        src={photo}
        alt="Garden"
      />

    </section>
  );
}
