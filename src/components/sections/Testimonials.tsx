import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 px-6 bg-card relative overflow-hidden" data-testid="section-testimonials">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex justify-center text-primary"
        >
          <Quote size={48} strokeWidth={1} />
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl font-serif text-foreground leading-relaxed mb-12"
        >
          "Aurelius didn't just redesign our platform; they redefined how our users interact with our brand. The level of craftsmanship is unparalleled."
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-lg font-medium text-foreground uppercase tracking-widest mb-2">Elena Rostova</div>
          <div className="text-sm text-primary tracking-wider uppercase">CEO, Vesper Financial</div>
        </motion.div>
      </div>
    </section>
  );
}
