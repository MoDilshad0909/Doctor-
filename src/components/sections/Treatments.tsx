"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { ArrowRight, Sparkles, Activity, ShieldPlus, Baby, HeartPulse, Dna, Syringe, Crown } from "lucide-react";
import Link from "next/link";

export default function Treatments() {
  const treatments = [
    { title: "Braces & Orthodontics", desc: "Straighten your teeth and correct your bite with traditional or ceramic braces.", icon: <Sparkles className="w-6 h-6 text-primary" /> },
    { title: "Invisible Aligners", desc: "Clear, removable aligners for a discreet way to achieve a perfect smile.", icon: <Activity className="w-6 h-6 text-primary" /> },
    { title: "Dental Implants", desc: "Permanent replacement for missing teeth, restoring function and aesthetics.", icon: <Dna className="w-6 h-6 text-primary" /> },
    { title: "Root Canal Treatment", desc: "Save infected teeth with painless root canal therapy using advanced tech.", icon: <ShieldPlus className="w-6 h-6 text-primary" /> },
    { title: "Smile Makeover", desc: "Comprehensive cosmetic treatments to give you the smile of your dreams.", icon: <HeartPulse className="w-6 h-6 text-primary" /> },
    { title: "Kids Dentistry", desc: "Gentle and fun dental care to ensure your child's teeth grow healthy.", icon: <Baby className="w-6 h-6 text-primary" /> },
    { title: "Tooth Extraction", desc: "Safe and painless removal of damaged teeth or impacted wisdom teeth.", icon: <Syringe className="w-6 h-6 text-primary" /> },
    { title: "Dental Crowns & Bridges", desc: "Restore damaged or missing teeth with custom-made crowns and bridges.", icon: <Crown className="w-6 h-6 text-primary" /> },
  ];

  return (
    <Section id="treatments" className="bg-slate-50 dark:bg-slate-900/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Premium Dental Treatments</h2>
        <p className="text-muted-foreground text-lg">
          We offer a comprehensive range of dental services under one roof, using the latest technology to ensure optimal results.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {treatments.map((treatment, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
          >
            <Card className="h-full p-6 group flex flex-col justify-between hover:shadow-lg transition-all duration-300 border-b-4 border-b-transparent hover:border-b-primary">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {treatment.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{treatment.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
                  {treatment.desc}
                </p>
              </div>
              <Link href="#appointment" className="inline-flex items-center text-sm font-medium text-primary group-hover:text-primary-hover transition-colors">
                Book Consultation <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
