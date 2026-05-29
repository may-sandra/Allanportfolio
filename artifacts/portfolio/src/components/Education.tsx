import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    institution: "Emurgo",
    degree: "Certification in Blockchain Development (Cardano)",
    period: "Nov 2021 – May 2022",
    icon: <Award className="w-5 h-5 text-primary" />
  },
  {
    institution: "AICE",
    degree: "Certification in Data Science & AI Engineering",
    period: "2021",
    icon: <Award className="w-5 h-5 text-primary" />
  },
  {
    institution: "Multimedia University of Kenya",
    degree: "BSc. Software Engineering",
    period: "2015 – 2019",
    details: "Second Class Honors, Upper Division",
    icon: <GraduationCap className="w-5 h-5 text-primary" />
  },
  {
    institution: "Moi Forces Academy",
    degree: "Kenya Certificate of Secondary Education",
    period: "2010 – 2014",
    details: "Grade: A- (76 Points)",
    icon: <GraduationCap className="w-5 h-5 text-primary" />
  }
];

const interests = [
  "Software Design & Development", "AI & Robotics", "Data Science & ML", 
  "Business Applications of Technology", "IoT", "Smart Houses", "3D Printing & Programming"
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold font-mono text-foreground flex items-center gap-2">
              <span className="text-primary text-xl">03.</span> Education & Interests
            </h2>
            <div className="h-[1px] bg-border flex-1 max-w-xs" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6 font-mono border-b border-border/50 pb-2">Academic Background</h3>
              <div className="space-y-6">
                {education.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{item.degree}</h4>
                      <p className="text-primary font-mono text-sm">{item.institution}</p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-muted-foreground text-sm font-mono">{item.period}</span>
                      </div>
                      {item.details && (
                        <p className="text-muted-foreground text-sm mt-1">{item.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground mb-6 font-mono border-b border-border/50 pb-2">Areas of Interest</h3>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <div 
                    key={index}
                    className="bg-card border border-border px-4 py-2 rounded-full text-sm text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
