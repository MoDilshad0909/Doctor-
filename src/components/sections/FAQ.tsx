"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/section";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How much do braces cost?",
      a: "The cost of braces varies depending on the type of braces (metal, ceramic, lingual) and the complexity of your case. We offer flexible payment plans. Please book a consultation for an accurate estimate.",
    },
    {
      q: "How long does braces treatment take?",
      a: "Braces treatment usually takes between 12 to 24 months, depending on the individual case and treatment plan. Regular visits every 4-6 weeks are required.",
    },
    {
      q: "Is root canal painful?",
      a: "With modern anesthesia and techniques, a root canal is virtually painless and feels similar to getting a standard filling. Most patients report immediate relief from tooth pain after the procedure.",
    },
    {
      q: "How often should I visit the dentist?",
      a: "We recommend visiting the dentist every 6 months for a routine check-up and professional cleaning to maintain optimal oral health and catch any issues early.",
    },
    {
      q: "How much is teeth whitening?",
      a: "The cost of professional teeth whitening varies. We offer both in-clinic advanced whitening and take-home kits. Contact our clinic in Aliganj, Lucknow for our latest offers and pricing.",
    },
    {
      q: "Do you offer emergency dental care?",
      a: "Yes, we provide emergency dental services for severe tooth pain, knocked-out teeth, broken crowns, and other urgent dental issues. Please call us immediately if you have an emergency.",
    }
  ];

  return (
    <Section id="faq" className="bg-slate-50 dark:bg-slate-900/50">
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Find answers to common questions about our dental treatments, clinic policies, and oral health.
          </p>
          <div className="glass p-6 rounded-2xl">
            <h3 className="font-semibold text-lg mb-2">Still have questions?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.
            </p>
            <a href="tel:+917880711533" className="inline-flex items-center justify-center h-10 px-4 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-hover transition-colors">
              Get in touch
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 border border-border rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 focus:outline-none"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="font-medium text-foreground text-lg">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-4 text-muted-foreground">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
