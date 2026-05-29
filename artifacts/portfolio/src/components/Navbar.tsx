import React from "react";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/40 py-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-mono font-bold text-xl text-primary flex items-center gap-2">
          <span>~/</span>
          <span className="text-foreground">allan_ochieng</span>
          <span className="animate-pulse block w-2 h-5 bg-primary"></span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm">
          <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">01. Skills</a>
          <a href="#experience" className="text-muted-foreground hover:text-primary transition-colors">02. Experience</a>
          <a href="#education" className="text-muted-foreground hover:text-primary transition-colors">03. Education</a>
          <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">04. Contact</a>
          <a 
            href={`${import.meta.env.BASE_URL}Allan_Ochieng_CV.pdf`} 
            download="Allan_Ochieng_CV.pdf"
            className="border border-primary text-primary px-4 py-2 rounded hover:bg-primary/10 transition-colors"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
