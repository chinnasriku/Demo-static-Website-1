import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 px-6 bg-primary relative overflow-hidden" data-testid="section-cta">
      {/* Abstract geometric background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-serif text-primary-foreground font-bold mb-8"
        >
          Ready to build something extraordinary?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-primary-foreground/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light"
        >
          Let's discuss how we can elevate your digital presence and create lasting value for your brand.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="inline-flex items-center gap-4 px-10 py-5 bg-primary-foreground text-primary font-medium tracking-widest uppercase text-sm group"
        >
          Start a Conversation
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </motion.button>
      </div>
    </section>
  );
}
