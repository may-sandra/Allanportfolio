import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[100dvh] flex items-center pt-20 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="font-mono text-primary mb-5 text-sm md:text-base">
            &gt; Hello, world. I am
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-foreground">
            Allan Ochieng.
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-muted-foreground mb-8">
            Senior Software Engineer.
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            I am a highly technical, versatile engineer building real products that real people use. With 6+ years of experience across backend, frontend, mobile, cloud, and AI, I specialize in architecting scalable systems and shipping robust solutions.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="font-mono bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="#experience">
                View My Work <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="font-mono border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
              <a href={`${import.meta.env.BASE_URL}Allan_Ochieng_CV.pdf`} download="Allan_Ochieng_CV.pdf">
                <FileDown className="mr-2 h-4 w-4" /> Download CV
              </a>
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <a href="https://www.linkedin.com/in/allan-ochieng-89011a160/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="mailto:allanochieng307@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
