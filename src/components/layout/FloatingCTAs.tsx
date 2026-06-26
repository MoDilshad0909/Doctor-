"use client";

import { MessageCircle, Phone, Calendar } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingCTAs() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* WhatsApp Floating Button (Desktop & Mobile) */}
      <a
        href="https://wa.me/917880711533?text=Hi%20Dr.%20Shitij,%20I%20would%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed z-50 bottom-24 right-4 md:bottom-8 md:right-8 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 md:w-10 md:h-10" />
      </a>

      {/* Sticky Mobile CTA Bar */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-border p-3 flex md:hidden gap-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] transition-transform duration-300 ${
          isVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a 
          href="tel:+917880711533" 
          className="flex-1 flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-medium py-3 rounded-xl text-sm"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <Link 
          href="#appointment" 
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-medium py-3 rounded-xl text-sm"
        >
          <Calendar className="w-4 h-4" />
          Book
        </Link>
      </div>
    </>
  );
}
