import React, { useEffect, useState } from "react";
import { Link } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50" : "bg-transparent"}`}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl text-foreground tracking-wide hover:text-primary transition-colors" data-testid="nav-logo">
          Allan Ochieng
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#skills"     className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-skills">Skills</a>
          <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-experience">Experience</a>
          <a href="#projects"   className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-projects">Projects</a>
          <a href="#education"  className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-education">Education</a>
          <a href="#contact"    className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-contact">Contact</a>
          <a
            href={`${import.meta.env.BASE_URL}Allan_Ochieng_CV.pdf`}
            download="Allan_Ochieng_CV.pdf"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors text-sm font-semibold"
            data-testid="nav-download-cv"
          >
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
