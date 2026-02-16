import { motion } from "framer-motion";

const projects = [
  {
    title: "AWS Capstone – Cloud Web Application",
    description: "Building and deploying a web application on AWS using EC2, S3, and IAM. Focused on deployment workflow, access control, and cloud fundamentals.",
    tags: ["AWS", "EC2", "S3", "IAM"],
    status: "Ongoing",
  },
  {
    title: "CNC Cleaning System – IIT Madras",
    description: "Automated CNC cleaning solution using embedded controllers and sensors. Replaced manual processes with safer, repeatable automation at AMTDC.",
    tags: ["Embedded", "Automation", "IIT Madras"],
  },
  {
    title: "Aura Mobiles – E-Commerce App",
    description: "Responsive, mobile-first e-commerce frontend using HTML, CSS, and JavaScript. Designed with scalability for future backend and cloud integration.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "IoT Smart Parking System",
    description: "IoT parking system with access control and pricing logic. Demonstrated sensor-to-decision workflow with real-world constraints.",
    tags: ["IoT", "Sensors", "Embedded"],
  },
  {
    title: "Hospital Data Analysis Dashboard",
    description: "Power BI dashboard to visualize hospital operational data. Converted raw datasets into decision-friendly insights.",
    tags: ["Power BI", "Data Analysis"],
  },
  {
    title: "Municipality Water Management",
    description: "IoT-based water monitoring and billing concept for civic use. Addressed consumption tracking and automation challenges.",
    tags: ["IoT", "Automation", "Civic Tech"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">// Portfolio</p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Featured <span className="text-primary">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="font-mono text-primary text-sm">0{i + 1}</span>
                <div className="h-px flex-1 bg-border group-hover:bg-primary/30 transition-colors duration-300" />
                {project.status && (
                  <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-3 py-1 rounded-full border border-border text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
