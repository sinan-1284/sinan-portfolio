import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Smart Home IoT System",
    desc: "A complete home automation system using ESP8266 and sensors to monitor and control appliances remotely.",
    tech: ["ESP8266", "MQTT", "Python"],
  },
  {
    title: "Tempro",
    desc: "IoT-based temperature and humidity monitoring system with real-time data visualization.",
    tech: ["Arduino", "Sensors", "Web Dashboard"],
  },
  {
    title: "RFID Attendance System",
    desc: "Automated attendance tracking using RFID technology with a database backend.",
    tech: ["RFID", "Arduino", "Python"],
  },
  {
    title: "To-Do List App",
    desc: "A clean desktop task manager built with Python and Tkinter for everyday productivity.",
    tech: ["Python", "Tkinter"],
  },
  {
    title: "Workfolio",
    desc: "Remote work tracker to log tasks, track hours, and manage productivity for distributed teams.",
    tech: ["JavaScript", "APIs"],
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-heading text-3xl font-bold mb-12 text-center"
      >
        My <span className="text-gradient">Projects</span>
      </motion.h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card-gradient border border-border rounded-xl p-6 flex flex-col hover:border-primary/40 transition-colors group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-heading font-semibold text-foreground">{p.title}</h3>
              <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
            </div>
            <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-1 rounded bg-transparent text-foreground border border-border">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
