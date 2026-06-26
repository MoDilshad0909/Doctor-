"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Heart, Sparkles, Smile } from "lucide-react";

export default function TrustBar() {
  const items = [
    { icon: <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />, text: "5.0 ★ Google Rated" },
    { icon: <ShieldCheck className="w-5 h-5 text-primary" />, text: "Experienced Orthodontist" },
    { icon: <Sparkles className="w-5 h-5 text-primary" />, text: "Modern Dental Care" },
    { icon: <Heart className="w-5 h-5 text-primary" />, text: "Patient Focused" },
    { icon: <Smile className="w-5 h-5 text-primary" />, text: "Comfortable Treatment" },
  ];

  return (
    <div className="bg-primary/5 border-y border-primary/10 py-8 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="p-2 rounded-full bg-white shadow-sm">
                {item.icon}
              </div>
              <span className="font-semibold text-sm md:text-base text-foreground/80">
                {item.text}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
