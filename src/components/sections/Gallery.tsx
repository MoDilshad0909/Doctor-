/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";

export default function Gallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&auto=format&fit=crop", alt: "Modern Reception Area", span: "md:col-span-2 md:row-span-2" },
    { src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=400&auto=format&fit=crop", alt: "Advanced Dental Chair", span: "md:col-span-1 md:row-span-1" },
    { src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&auto=format&fit=crop", alt: "Sterilization Room", span: "md:col-span-1 md:row-span-1" },
    { src: "https://images.unsplash.com/photo-1598256989800-fea5f95ae840?q=80&w=600&auto=format&fit=crop", alt: "Consultation Room", span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <Section id="gallery">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Take a Tour of Our Clinic</h2>
        <p className="text-muted-foreground text-lg">
          Experience a warm, comfortable, and hygienic environment designed to make your dental visit stress-free.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-[600px]">
        {images.map((image, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className={`relative rounded-2xl overflow-hidden group cursor-pointer ${image.span}`}
          >
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 z-10" />
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute bottom-4 left-4 z-20">
              <span className="bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                {image.alt}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
