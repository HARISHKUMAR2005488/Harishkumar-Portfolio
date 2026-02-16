import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming & Web",
    icon: "{ }",
    skills: ["Python", "C/C++", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "AI & Automation",
    icon: "◇",
    skills: ["Prompt Engineering", "n8n Automation", "Google GenAI"],
  },
  {
    title: "Embedded & IoT",
    icon: "⚙",
    skills: ["Embedded Systems", "IoT Architecture", "Sensors & Actuators", "Wokwi Simulator"],
  },
  {
    title: "Cloud & Tools",
    icon: "☁",
    skills: ["AWS EC2 / S3 / IAM", "Power BI", "Git", "VS Code", "Linux (RHEL)"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// Skills & Expertise</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:box-glow transition-all duration-300"
            >
              <span className="font-mono text-2xl text-primary mb-4 block">{cat.icon}</span>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-4">{cat.title}</h3>
              <ul className="space-y-2">
                {cat.skills.map((skill) => (
                  <li key={skill} className="font-mono text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
