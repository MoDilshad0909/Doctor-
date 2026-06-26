"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Stethoscope, Clock, Award, Shield, HeartHandshake, Microscope } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      title: "Experienced Dentist",
      description: "Dr. Shitij Srivastava is a highly qualified Orthodontist & Implantologist with years of experience.",
      icon: <Award className="w-8 h-8 text-primary" />,
    },
    {
      title: "Modern Equipment",
      description: "We use state-of-the-art dental technology for precise diagnoses and effective treatments.",
      icon: <Microscope className="w-8 h-8 text-primary" />,
    },
    {
      title: "Gentle Treatment",
      description: "Our approach focuses on pain-free and comfortable procedures, ensuring a stress-free visit.",
      icon: <HeartHandshake className="w-8 h-8 text-primary" />,
    },
    {
      title: "Advanced Sterilization",
      description: "We maintain the highest standards of hygiene and sterilization for your safety.",
      icon: <Shield className="w-8 h-8 text-primary" />,
    },
    {
      title: "Affordable Pricing",
      description: "Premium dental care that doesn't break the bank. Transparent pricing with no hidden costs.",
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
    },
    {
      title: "Personalized Care",
      description: "Every smile is unique. We tailor our treatment plans specifically to your dental needs.",
      icon: <Clock className="w-8 h-8 text-primary" />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Section className="bg-slate-50 dark:bg-slate-900/50">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
        <p className="text-muted-foreground text-lg">
          We combine expertise, technology, and compassion to provide the best dental experience in Aliganj, Lucknow.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <Card className="h-full p-8 text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
