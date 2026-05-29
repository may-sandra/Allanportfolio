import React from "react";
import { motion } from "framer-motion";
import { Server, Layout, Smartphone, Database, Cloud, BrainCircuit, PenTool, LayoutGrid } from "lucide-react";

const skillCategories = [
  {
    title: "Backend",
    icon: <Server className="h-5 w-5" />,
    skills: ["Laravel", "Node.js", "Django", "Flask"]
  },
  {
    title: "Frontend",
    icon: <Layout className="h-5 w-5" />,
    skills: ["React.js", "Vue.js", "React Native", "Three.js"]
  },
  {
    title: "Mobile",
    icon: <Smartphone className="h-5 w-5" />,
    skills: ["Kotlin (Android)", "React Native"]
  },
  {
    title: "Data Science & AI",
    icon: <BrainCircuit className="h-5 w-5" />,
    skills: ["Python", "LangChain", "Ollama", "OpenAI", "Deepseek", "Gemini"]
  },
  {
    title: "Databases",
    icon: <Database className="h-5 w-5" />,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Neo4j"]
  },
  {
    title: "Cloud & DevOps",
    icon: <Cloud className="h-5 w-5" />,
    skills: ["AWS", "GCP", "Azure", "Digital Ocean", "Scaleway", "Linode"]
  },
  {
    title: "CMS & Design",
    icon: <PenTool className="h-5 w-5" />,
    skills: ["WordPress", "WIX", "Figma"]
  },
  {
    title: "Architecture & Leadership",
    icon: <LayoutGrid className="h-5 w-5" />,
    skills: ["System Architecture", "API Design", "Agile", "Team Leadership", "Data Warehousing"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold font-mono text-foreground flex items-center gap-2">
              <span className="text-primary text-xl">01.</span> Technical Arsenal
            </h2>
            <div className="h-[1px] bg-border flex-1 max-w-xs" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4 text-primary">
                  {category.icon}
                  <h3 className="font-semibold text-foreground tracking-wide">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md border border-border/50"
                    >
                      {skill}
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
