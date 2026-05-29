import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, FileDown, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&q=80')`,
        }}
      />
      {/* Warm cream overlay — keeps the palette while showing the image */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(28,55%,96%)]/90 via-[hsl(25,45%,95%)]/85 to-[hsl(92,20%,88%)]/80" />
      {/* Subtle bottom fade into page background */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 container mx-auto px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-accent font-semibold tracking-widest text-xs uppercase mb-5 letter-spacing-wide" data-testid="hero-eyebrow">
            Senior Software Engineer &nbsp;·&nbsp; Nairobi, Kenya
          </p>

          <h1 className="font-serif text-6xl md:text-8xl text-foreground leading-none mb-4" data-testid="hero-name">
            Full-stack<br />Developer.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed" data-testid="hero-description">
            Building real products for real people — across backend, frontend, mobile, cloud, and AI — for over 6 years.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-14">
            <a
              href="#experience"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              data-testid="hero-cta-work"
            >
              View My Work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}Allan_Ochieng_CV.pdf`}
              download="Allan_Ochieng_CV.pdf"
              className="border border-primary text-primary px-6 py-3 rounded-md font-semibold hover:bg-primary/10 transition-colors inline-flex items-center gap-2"
              data-testid="hero-cta-cv"
            >
              <FileDown className="h-4 w-4" /> Download CV
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/allan-ochieng-89011a160/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
              data-testid="hero-linkedin"
            >
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
            <a
              href="mailto:allanochieng307@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
              data-testid="hero-email"
            >
              <Mail className="h-5 w-5" /> allanochieng307@gmail.com
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-muted-foreground/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
