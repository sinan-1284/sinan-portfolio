import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HeroSection = () => (
  <section className="min-h-screen flex items-center justify-center section-padding pt-28">
    <div className="max-w-3xl mx-auto text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-primary font-heading text-sm tracking-widest uppercase mb-4"
      >
        IoT Engineer &bull; Software Developer
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6"
      >
        Hi, I'm{" "}
        <span className="text-gradient">Mohammed Sinan AR</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-10"
      >
        Passionate about building smart systems with IoT and automation
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex items-center justify-center gap-4"
      >
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Contact Me
        </a>
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-heading font-semibold text-sm border border-border text-foreground hover:border-primary/50 transition-colors"
        >
          View Projects
        </a>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16"
      >
        <a href="#about">
          <ArrowDown className="mx-auto text-muted-foreground animate-bounce" size={20} />
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
