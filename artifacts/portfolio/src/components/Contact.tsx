import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="font-mono text-primary mb-4 text-sm">
            04. What's Next?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get In Touch
          </h2>
          
          <p className="text-muted-foreground mb-12 text-lg">
            I'm currently looking for new opportunities. Whether you have a question, a project, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a 
              href="mailto:allanochieng307@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors bg-card px-6 py-3 rounded-lg border border-border/50 hover:border-primary/30 w-full sm:w-auto justify-center"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span>allanochieng307@gmail.com</span>
            </a>
            
            <a 
              href="tel:+254705461091"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors bg-card px-6 py-3 rounded-lg border border-border/50 hover:border-primary/30 w-full sm:w-auto justify-center"
            >
              <Phone className="w-5 h-5 text-primary" />
              <span>+254 705 461 091</span>
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a 
              href="https://www.linkedin.com/in/allan-ochieng-89011a160/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-secondary rounded-full text-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <Linkedin className="w-6 h-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <div className="flex items-center gap-2 p-3 bg-secondary rounded-full text-foreground px-5 cursor-default">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Nairobi, Kenya</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
