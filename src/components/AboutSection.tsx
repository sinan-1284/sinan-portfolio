import { motion } from "framer-motion";
import { Cpu, BookOpen, Lightbulb, Users } from "lucide-react";

const highlights = [
  { icon: Cpu, text: "IoT & Embedded Systems" },
  { icon: Lightbulb, text: "Robotics & Automation" },
  { icon: BookOpen, text: "AI & Software Dev" },
  { icon: Users, text: "Teaching & Mentoring" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl font-bold mb-8 text-center"
      >
        About <span className="text-gradient">Me</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-center max-w-2xl mx-auto mb-12 leading-relaxed"
      >
        I'm an IoT Engineer and Software Developer with a deep passion for embedded systems, robotics, automation, and artificial intelligence. I love transforming ideas into real-world projects — from smart home systems to RFID-based solutions. Beyond building, I enjoy teaching and mentoring students, helping them discover the exciting world of hardware and code.
      </motion.p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((h, i) => (
          <motion.div
            key={h.text}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-gradient border border-border rounded-xl p-5 text-center glow-box"
          >
            <h.icon className="mx-auto text-primary mb-3" size={24} />
            <p className="text-sm font-medium text-foreground">{h.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
