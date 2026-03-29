import { motion } from "framer-motion";

const categories = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "TypeScript", "C/C++", "Embedded C", "SQL"],
  },
  {
    title: "Web & Scripting",
    skills: ["Node.js", "HTML", "CSS", "MicroPython"],
  },
  {
    title: "Technologies",
    skills: ["IoT", "Embedded Systems", "Robotics"],
  },
  {
    title: "Hardware",
    skills: ["ESP8266", "Arduino", "Sensors"],
  },
  {
    title: "Tools & Platforms",
    skills: ["GitHub", "Git", "VS Code", "Arduino IDE", "PlatformIO", "Thonny", "Postman", "Docker", "Firebase", "Linux", "APIs"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding">
    <div className="max-w-4xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl font-bold mb-12 text-center"
      >
        My <span className="text-gradient">Skills</span>
      </motion.h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card-gradient border border-border rounded-xl p-6"
          >
            <h3 className="font-heading font-semibold text-primary mb-4 text-sm tracking-wide uppercase">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
