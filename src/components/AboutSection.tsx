import { motion } from "framer-motion";

const stats = [
  { value: "8.63", label: "CGPA" },
  { value: "6+", label: "Projects" },
  { value: "10+", label: "Certifications" },
  { value: "2", label: "Internships" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// About Me</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-8">
            Passionate About<br />
            <span className="text-primary">Engineering Excellence</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm Harishkumar G, an Electronics and Communication Engineering undergraduate at GRT Institute of Engineering and Technology (2022–2026). I have practical exposure to cloud-based application development, embedded systems, and AI-assisted automation.
            </p>
            <p>
              Trained through industry-led programs by AWS and Red Hat professionals, I bring hands-on experience building and deploying real-world projects. Currently working on an AWS Capstone web application, with interests in cloud engineering, systems roles, and technology consulting.
            </p>
            <div className="pt-2">
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Location</p>
              <p className="text-foreground">Nemili TK, Ranipet DT, Tamilnadu</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors duration-300"
              >
                <p className="font-heading text-3xl font-bold text-primary text-glow mb-1">{stat.value}</p>
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
