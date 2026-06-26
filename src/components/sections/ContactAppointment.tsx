"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function ContactAppointment() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      // Reset after 3 seconds
      setTimeout(() => setFormStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <Section id="appointment" className="bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-full blur-3xl -z-10 hidden lg:block" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Book Your Consultation</h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Take the first step towards a confident smile. Schedule an appointment with Dr. Shitij Srivastava at Smiles N&apos; Braces Dental Clinic today.
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Clinic Address</h4>
                <p className="text-muted-foreground">
                  C-58, Sector-O, Near City Montessori School,<br />
                  Aliganj, Lucknow, Uttar Pradesh 226024
                </p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary text-sm font-medium hover:underline mt-2 inline-block">
                  Get Directions
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Phone Number</h4>
                <a href="tel:+917880711533" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 7880711533
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Working Hours</h4>
                <p className="text-muted-foreground">Mon - Sat: 10:00 AM - 8:00 PM</p>
                <p className="text-muted-foreground">Sunday: By Appointment</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="p-8 shadow-xl border-border/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm relative overflow-hidden">
            {formStatus === "success" ? (
              <div className="flex flex-col items-center justify-center text-center h-full py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4"
                >
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Request Sent!</h3>
                <p className="text-muted-foreground">
                  Thank you for reaching out. Our team will contact you shortly to confirm your appointment.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold mb-6">Request Appointment</h3>
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full Name</label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-1.5">Phone Number</label>
                  <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" required />
                </div>
                
                <div>
                  <label htmlFor="treatment" className="block text-sm font-medium mb-1.5">Interested Treatment</label>
                  <select 
                    id="treatment" 
                    className="flex h-12 w-full rounded-xl border border-border bg-transparent px-4 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
                    required
                  >
                    <option value="" disabled>Select a treatment...</option>
                    <option value="braces">Braces & Orthodontics</option>
                    <option value="aligners">Invisible Aligners</option>
                    <option value="implants">Dental Implants</option>
                    <option value="root-canal">Root Canal Treatment</option>
                    <option value="whitening">Teeth Whitening</option>
                    <option value="general">General Checkup</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="date" className="block text-sm font-medium mb-1.5">Preferred Date</label>
                  <Input id="date" type="date" required />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={3}
                    className="flex w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary resize-none"
                    placeholder="Tell us about your dental concern..."
                  />
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full mt-2" 
                  disabled={formStatus === "submitting"}
                >
                  {formStatus === "submitting" ? "Sending Request..." : "Book Appointment"}
                </Button>
              </form>
            )}
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
