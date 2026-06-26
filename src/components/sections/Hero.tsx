/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Calendar, Phone } from "lucide-react";

export default function Hero() {
  return (
    <Section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden" container={false}>
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 -z-10" />
      <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-secondary/20 blur-3xl" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Accepting New Patients
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Confident Smiles <br className="hidden md:block" />
              <span className="text-primary">Begin Here</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Expert Dental Care by <strong className="text-foreground">Dr. Shitij Srivastava</strong>. 
              Experience premium, comfortable, and advanced dentistry in Aliganj, Lucknow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="group">
                <a href="#appointment">
                  <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  Book Appointment
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-white dark:bg-slate-800">
                <a href="tel:+917880711533">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Image & Floating Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center lg:justify-end"
          >
            {/* Main Image Placeholder */}
            <div className="w-full max-w-md aspect-[4/5] rounded-[2.5rem] bg-slate-200 dark:bg-slate-700 overflow-hidden relative shadow-2xl border-8 border-white dark:border-slate-800">
               {/* Note: Replacing with an actual image is ideal here. Use an Unsplash placeholder for now. */}
               <img 
                 src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
                 alt="Modern Dental Clinic"
                 className="w-full h-full object-cover"
               />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 md:left-0 lg:-left-12 glass p-4 rounded-2xl flex items-center gap-4 max-w-[280px]"
            >
              <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Top Rated Clinic</p>
                <p className="text-xs text-muted-foreground">5.0 ★ Google Reviews</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
