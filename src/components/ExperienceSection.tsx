import { motion } from "framer-motion";

const experiences = [
  {
    company: "NextBot Labs",
    role: "Founder & CEO",
    period: "2023 – Present",
    points: [
      "Conducted IoT and robotics workshops",
      "Mentored students in hands-on technical projects",
      "Built innovative real-world prototypes",
    ],
  },
  {
    company: "Curiosity Weekends",
    role: "Co-Founder & Senior IoT Engineer",
    period: "2024 - present",
    points: [
      "Organized weekend workshops for students",
      "Guided learners through IoT and robotics projects",
      "Built innovative student-driven projects",
    ],
  },
  {
    company: "Electro Sparkzz",
    role: "Co-Founder & CMO",
    period: "2025 - present",
    points: [
      "Electronics-focused company for circuits and hardware",
      "Designed and developed electronic systems and prototypes",
      "Worked on practical embedded solutions",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="max-w-3xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl font-bold mb-12 text-center"
      >
        My <span className="text-gradient">Experience</span>
      </motion.h2>
      <div className="relative border-l-2 border-border pl-8 space-y-10">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative"
          >
            <div className="absolute -left-[2.55rem] top-1.5 w-3 h-3 rounded-full bg-primary" />
            <h3 className="font-heading font-semibold text-lg text-foreground">{exp.company}</h3>
            <p className="text-primary text-sm font-medium">{exp.role}</p>
            {exp.period && (
              <p className="text-xs text-muted-foreground mt-0.5">{exp.period}</p>
            )}
            <ul className="mt-3 space-y-1.5">
              {exp.points.map((pt) => (
                <li key={pt} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1.5 shrink-0 w-1 h-1 rounded-full bg-primary inline-block" />
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;

