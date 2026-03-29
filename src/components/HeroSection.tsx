import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import profile from "@/assets/profile.png";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden pt-28 px-6">

    {/* 🔥 BACKGROUND GLOW */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,200,0,0.08),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,200,0,0.05),transparent_40%)]"></div>

    <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-24 items-center z-10">

      {/* LEFT CONTENT */}
      <div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-primary font-heading text-sm tracking-widest uppercase mb-4"
        >
          IoT Engineer • Software Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          Hi, I'm <br />
          <span className="text-gradient">Mohammed Sinan A R</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-muted-foreground text-base md:text-lg max-w-md mb-10"
        >
          Passionate about building smart systems with IoT and automation
        </motion.p>

      </div>

      {/* RIGHT IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="relative flex justify-center"
      >
        {/* subtle glow */}
        <div className="absolute w-[500px] h-[500px] bg-primary/15 blur-3xl rounded-full"></div>

        <img
          src={profile}
          alt="profile"
          className="relative w-[520px] md:w-[600px] lg:w-[650px] xl:w-[700px] rounded-xl object-cover grayscale hover:grayscale-0 transition duration-500"
        />
      </motion.div>

    </div>

    {/* SCROLL ICON */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <a href="#about">
        <ArrowDown className="text-muted-foreground animate-bounce" size={20} />
      </a>
    </motion.div>
  </section>
);

export default HeroSection;

