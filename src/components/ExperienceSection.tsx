import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

const certifications = [
  "AWS Cloud Quest – Cloud Practitioner",
  "AWS Cloud Foundations",
  "AWS Security Foundations",
  "AWS Technical Essentials",
  "AWS AI & ML Foundations",
  "Red Hat – Linux Fundamentals (RHEL 9.1)",
  "Red Hat – Intro to Python Programming",
  "Tata Group – GenAI Powered Data Analytics",
  "NPTEL – Cryptography & Network Security",
  "NPTEL – Google Cloud Computing",
  "Prompt Engineering – CodeSignal",
  "n8n Automation – Simplilearn",
];

const achievements = [
  "Smart India Hackathon Finalist",
  "Contributed ideas at Viksit Bharat@2047 by MyGov",
  "2nd place – Add-Zap Competition, Vel Tech Multi-Tech University",
  "2nd place – Circuit Debugging, Sriram Engineering College",
  "National Level Virtual Innovate Hackathon 4.0 Participant",
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-5 h-5 text-primary" />
              <p className="font-mono text-primary text-sm tracking-widest uppercase">// Certifications</p>
            </div>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-md border border-border hover:border-primary/30 transition-colors duration-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-sm text-muted-foreground">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-5 h-5 text-primary" />
              <p className="font-mono text-primary text-sm tracking-widest uppercase">// Achievements</p>
            </div>
            <div className="space-y-3">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-md border border-border hover:border-primary/30 transition-colors duration-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span className="text-sm text-muted-foreground">{ach}</span>
                </motion.div>
              ))}
            </div>

            {/* Internships */}
            <div className="mt-10">
              <p className="font-mono text-primary text-sm tracking-widest uppercase mb-6">// Internships</p>
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-lg p-5">
                  <h4 className="font-heading font-semibold text-foreground">NASSCOM – Google Generative AI</h4>
                  <p className="font-mono text-xs text-primary mb-2">Jul 2025 – Sep 2025</p>
                  <p className="text-sm text-muted-foreground">AI-driven automation and data processing using Generative AI models with prompt engineering.</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-5">
                  <h4 className="font-heading font-semibold text-foreground">AMTDC – IIT Madras Research Park</h4>
                  <p className="font-mono text-xs text-primary mb-2">Jun 2025 – Jul 2025</p>
                  <p className="text-sm text-muted-foreground">Designed automated CNC Cleaning System with embedded controllers, sensors, and actuators.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
