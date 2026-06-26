/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { CheckCircle2 } from "lucide-react";

export default function AboutDoctor() {
  const highlights = [
    "Expert in Orthodontics & Braces",
    "Specialist in Invisible Aligners",
    "Advanced Implantology",
    "Patient-first Philosophy",
  ];

  return (
    <Section id="about" className="overflow-hidden bg-white dark:bg-slate-950">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Doctor Image Area */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square max-w-md mx-auto rounded-full bg-secondary/30 relative z-10 overflow-hidden border-8 border-white dark:border-slate-950 shadow-xl">
             {/* Note: Replacing with an actual image of Dr. Shitij is ideal here. */}
             <img 
                 src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop" 
                 alt="Dr. Shitij Srivastava"
                 className="w-full h-full object-cover"
               />
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg aspect-square bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="absolute bottom-10 right-10 md:right-20 glass p-4 rounded-2xl shadow-lg z-20">
            <p className="font-bold text-2xl text-primary">10+</p>
            <p className="text-sm font-medium text-foreground">Years Experience</p>
          </div>
        </motion.div>

        {/* Content Area */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Your Expert Dentist</h2>
          <h3 className="text-xl md:text-2xl text-primary font-semibold mb-6">Dr. Shitij Srivastava</h3>
          <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
            As a leading Orthodontist and Implantologist in Lucknow, Dr. Shitij Srivastava is dedicated to transforming smiles with precision and care. 
            With a friendly approach and a commitment to modern dentistry, he ensures every patient receives the highest standard of personalized treatment.
          </p>
          
          <ul className="grid sm:grid-cols-2 gap-4 mb-8">
            {highlights.map((item, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="font-heading font-bold text-3xl text-foreground">5k+</p>
              <p className="text-sm text-muted-foreground">Happy Patients</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <p className="font-heading font-bold text-3xl text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Commitment</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
