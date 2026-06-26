"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Verma",
      date: "2 months ago",
      text: "Got my braces done by Dr. Shitij. Amazing experience! The clinic is very clean and the staff is very polite. Highly recommended in Aliganj.",
    },
    {
      name: "Sneha Kapoor",
      date: "3 weeks ago",
      text: "I was always scared of dentists, but Dr. Shitij made my root canal completely painless. Best dental clinic in Lucknow for sure.",
    },
    {
      name: "Amit Singh",
      date: "1 month ago",
      text: "Took my mother for dental implants. The entire process was explained clearly and the treatment was very smooth. Very satisfied with the service.",
    },
    {
      name: "Priya Sharma",
      date: "4 months ago",
      text: "Using their invisible aligners right now. Great progress so far. Pricing is transparent and affordable compared to other premium clinics.",
    },
  ];

  return (
    <Section id="reviews" className="bg-white dark:bg-slate-950">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Patients Say</h2>
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="font-bold text-2xl">5.0</span>
          <div className="flex text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 fill-current" />
            ))}
          </div>
        </div>
        <p className="text-muted-foreground text-lg">
          Based on 200+ verified Google Reviews
        </p>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 lg:mx-0 lg:px-0 gap-6">
        {reviews.map((review, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="w-[85vw] sm:w-[300px] shrink-0 snap-center lg:w-auto"
          >
            <Card className="h-full p-6 flex flex-col">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl shrink-0">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 flex-grow leading-relaxed">
                &quot;{review.text}&quot;
              </p>
              
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#4285F4]" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="text-xs font-medium text-muted-foreground">Posted on Google</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
