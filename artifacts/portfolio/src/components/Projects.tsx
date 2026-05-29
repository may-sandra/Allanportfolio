import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    id: "afyarekod",
    number: "01",
    name: "AfyaRekod HMIS",
    tagline: "Hospital Management Information System",
    description:
      "A comprehensive health management platform covering finance, diagnostics, reporting, and dynamic feature management. Deployed across multiple healthcare institutions in Kenya.",
    tech: ["Node.js", "Laravel", "Django", "AWS", "Azure", "MongoDB", "Postgres"],
    links: [
      { label: "Platform", href: "https://afyarekod.com" },
      { label: "Patient Care", href: "https://afyacare.afyarekod.com" },
    ],
    highlight: "Head of Technologies — full stack ownership from architecture to deployment.",
  },
  {
    id: "myrekod",
    number: "02",
    name: "myrekod Patient Portal",
    tagline: "Universal Patient Platform",
    description:
      "A standalone, patient-facing portal built on top of the AfyaRekod platform. Includes a realtime chat engine, blockchain-based identity, and full cloud infrastructure across AWS, Azure, and GCP.",
    tech: ["Vue.js", "WebSockets", "Java Spring", "Azure", "GCP", "CI/CD"],
    links: [{ label: "Live Portal", href: "https://myrekod.com" }],
    highlight: "Technical & team lead — drove the product from concept to production.",
  },
  {
    id: "datainviz",
    number: "03",
    name: "DataInviz",
    tagline: "AI-Powered Data Visualization",
    description:
      "A data visualization platform combining Apache Superset with large language models (Gemini, Ollama). Runs llama, gemma, and mistral models on GCP GPUs with custom Grafana dashboards and conversational query interfaces.",
    tech: ["GCP", "Ollama", "Gemini", "Apache Superset", "Grafana", "Python", "LangChain"],
    links: [{ label: "Visit Site", href: "https://datainviz.ai/" }],
    highlight: "End-to-end: system design, GPU/VRAM configuration, and LLM pipeline architecture.",
  },
  {
    id: "abule",
    number: "04",
    name: "Abule",
    tagline: "Community Childcare Platform",
    description:
      "A digital community connector helping families find childcare. Features a full event management system with RSVPs, multilingual support, recurring events, role-based access, and location-aware virtual/physical events.",
    tech: ["React.js", "Node.js", "TypeScript", "Postgres", "OAuth 2.0"],
    links: [{ label: "Visit Site", href: "https://www.abule.io/" }],
    highlight: "Led full-cycle development across a multi-tenant, family-oriented platform.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/40">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-14">
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <span className="text-accent font-serif text-2xl italic">03.</span> Featured Projects
            </h2>
            <div className="section-rule" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card border border-border/60 rounded-xl p-7 hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col"
                data-testid={`project-card-${project.id}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="font-serif text-5xl text-border/80 leading-none select-none group-hover:text-accent/30 transition-colors">
                    {project.number}
                  </span>
                  <div className="flex gap-2 mt-1">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary border border-border/60 hover:border-primary/40 px-3 py-1.5 rounded-full transition-colors"
                        data-testid={`project-link-${project.id}`}
                      >
                        {link.label} <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-1">
                    {project.tagline}
                  </p>
                  <h3 className="text-xl font-bold text-foreground mb-3">{project.name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <p className="text-xs text-primary/80 italic mb-5 border-l-2 border-primary/30 pl-3">
                    {project.highlight}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag-pill" data-testid={`project-tech-${project.id}`}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
