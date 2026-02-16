import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// Contact</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Let's <span className="text-primary">Connect</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="bg-card border border-border rounded-lg p-8 space-y-6">
            <p className="text-muted-foreground text-center leading-relaxed">
              I'm always open to discussing new projects, engineering challenges, or collaboration opportunities.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:harishkumar2005488@gmail.com"
                className="flex items-center gap-4 p-4 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group"
              >
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase">Email</p>
                  <p className="text-foreground group-hover:text-primary transition-colors text-sm">harishkumar2005488@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919342540464"
                className="flex items-center gap-4 p-4 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group"
              >
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase">Phone</p>
                  <p className="text-foreground group-hover:text-primary transition-colors text-sm">+91 9342540464</p>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/harishkumar-g-b77112253"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group"
              >
                <Linkedin className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase">LinkedIn</p>
                  <p className="text-foreground group-hover:text-primary transition-colors text-sm">harishkumar-g</p>
                </div>
              </a>

              <a
                href="https://github.com/HARISHKUMAR2005488/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-md border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all duration-300 group"
              >
                <Github className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase">GitHub</p>
                  <p className="text-foreground group-hover:text-primary transition-colors text-sm">HARISHKUMAR2005488</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-md border border-border">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase">Location</p>
                  <p className="text-foreground text-sm">Nemili, Ranipet, Tamilnadu – 632502</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
