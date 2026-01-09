import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      className="hero hero-clean"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="hero-text">
        <h1>Niouma DIAKHABY</h1>

        <span className="hero-welcome">Bienvenue sur mon portfolio✨</span>
      </div>
    </motion.section>
  );
}
