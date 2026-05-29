import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Calendar } from "lucide-react";

const experiences = [
  {
    id: "abule",
    role: "Contract",
    company: "Abule Project",
    period: "Feb 2025 – May 2025",
    link: "https://www.abule.io/",
    description: "Digital community platform connecting families with childcare using ReactJS and NodeJS.",
    highlights: [
      "Led development of an event management platform with RSVPs and flexible signup types.",
      "Implemented multi-tenant support, role-based access (moderators/speakers/instructors).",
      "Built location-aware virtual/physical events, multilingual support, and recurring events."
    ],
    tech: ["Node.js", "TypeScript", "React.js", "Postgres", "OAuth 2.0", "JWTs"]
  },
  {
    id: "datainviz",
    role: "Senior Engineer",
    company: "DataInviz",
    period: "April 2024 – Present",
    link: "https://datainviz.ai/",
    description: "Data visualization platform using Apache Superset and LLMs.",
    highlights: [
      "Designed system architecture and GCP infrastructure (Cloud Run, artifact registry, GPUs).",
      "Set up Ollama with llama/gemma/mistral models.",
      "Built chat, questionnaire, database querying, and visualization modules.",
      "Customized Grafana and configured GPU/VRAM optimizations."
    ],
    tech: ["GCP", "Ollama", "Gemini", "Apache Superset", "Grafana", "Python"]
  },
  {
    id: "freelance",
    role: "Freelance Engineer",
    company: "Freelance Web Applications",
    period: "Nov 2024 – Feb 2025",
    link: "https://nenopress.com/",
    description: "Built content automation platforms and customized CMS solutions.",
    highlights: [
      "Built Nenopress (Next.js + Prisma) — content automation platform for bloggers.",
      "Set up WordPress sites with MariaDB/NGINX.",
      "Configured Zoho Mail (DKIM, DMARC, SPF), Google SEO, Meta pixels & Google AdSense."
    ],
    tech: ["Next.js", "Prisma", "WordPress", "MariaDB", "NGINX"]
  },
  {
    id: "myrekod",
    role: "Technical & Team Lead (Frontend)",
    company: "Universal Patient Portal — myrekod.com",
    period: "March 2022 – Nov 2024",
    link: "https://myrekod.com",
    description: "Standalone patient platform powered by afyarekod.",
    highlights: [
      "Led overall platform design including UI/UX, database schemas, and microservices architecture.",
      "Built realtime chat engine using Vue.js, WebSockets, and Spring APIs.",
      "Managed Azure/GCP cloud environments and CI/CD pipelines."
    ],
    tech: ["Vue.js", "WebSockets", "Java Spring", "Azure", "GCP", "CI/CD"]
  },
  {
    id: "afyarekod",
    role: "Head of Technologies",
    company: "AfyaRekod Limited",
    period: "Nov 2019 – Present",
    link: "https://afyarekod.com",
    description: "Hospital Management Information System (HMIS). Head of Tech since March 2021.",
    highlights: [
      "Led full platform design for finance, diagnostic, reporting, and feature management tools.",
      "Built and scaled APIs using Node.js, Laravel, and Django.",
      "Managed AWS and Azure cloud environments with MariaDB, MongoDB, and Postgres databases.",
      "Implemented security policies and deployed solutions to healthcare institutions."
    ],
    tech: ["Node.js", "Laravel", "Django", "AWS", "MongoDB", "Postgres"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-muted/20">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <span className="text-accent font-serif text-2xl italic">02.</span> Where I've Built
            </h2>
            <div className="section-rule" />
          </div>

          <div className="space-y-6">
            {experiences.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                data-testid={`experience-card-${job.id}`}
              >
                <div className="bg-card border border-border/60 rounded-xl p-6 hover:border-primary/40 hover:shadow-sm transition-all group">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-3 gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {job.role}
                        <span className="text-accent"> @ {job.company}</span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm shrink-0">
                      <Calendar className="w-4 h-4" />
                      <span>{job.period}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 font-medium">{job.description}</p>

                  <ul className="space-y-1.5 mb-5">
                    {job.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start text-muted-foreground text-sm">
                        <span className="text-primary mr-2 mt-0.5 shrink-0">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tech.map((t, i) => (
                      <span key={i} className="tag-pill">{t}</span>
                    ))}
                  </div>

                  {job.link && (
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                      data-testid={`experience-link-${job.id}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Visit Project
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={`${import.meta.env.BASE_URL}Allan_Ochieng_CV.pdf`}
              download="Allan_Ochieng_CV.pdf"
              className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors border-b border-primary/50 border-dashed pb-0.5"
            >
              View Full Work History in CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
