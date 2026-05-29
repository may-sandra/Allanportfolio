import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative bg-muted/30">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-accent font-semibold tracking-widest text-xs uppercase mb-4">
            05. What's Next?
          </p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-6 leading-tight">
            Get In Touch
          </h2>

          <p className="text-muted-foreground mb-12 text-lg max-w-lg mx-auto">
            I'm open to new opportunities — whether you have a project, a question, or just want to connect.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="mailto:allanochieng307@gmail.com"
              className="flex items-center gap-3 text-foreground hover:text-primary transition-colors bg-card px-6 py-3.5 rounded-xl border border-border/60 hover:border-primary/40 hover:shadow-sm w-full sm:w-auto justify-center group"
              data-testid="contact-email"
            >
              <Mail className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">allanochieng307@gmail.com</span>
            </a>

            <a
              href="tel:+254705461091"
              className="flex items-center gap-3 text-foreground hover:text-primary transition-colors bg-card px-6 py-3.5 rounded-xl border border-border/60 hover:border-primary/40 hover:shadow-sm w-full sm:w-auto justify-center group"
              data-testid="contact-phone"
            >
              <Phone className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">+254 705 461 091</span>
            </a>
          </div>

          <div className="flex justify-center items-center gap-4">
            <a
              href="https://www.linkedin.com/in/allan-ochieng-89011a160/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border/60 rounded-full text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors text-sm font-medium"
              data-testid="contact-linkedin"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border/60 rounded-full text-muted-foreground text-sm">
              <MapPin className="w-4 h-4 text-accent" /> Nairobi, Kenya
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
