import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Digital Architecture",
    desc: "We build scalable, resilient platforms that serve as the foundation for tomorrow's digital experiences.",
    number: "01"
  },
  {
    title: "Brand Narratives",
    desc: "Crafting compelling stories that resonate with your audience and leave a lasting impression in a crowded market.",
    number: "02"
  },
  {
    title: "Immersive Design",
    desc: "Creating interfaces that don't just look beautiful, but feel intuitive, fluid, and purposeful.",
    number: "03"
  },
  {
    title: "Strategic Innovation",
    desc: "Mapping the path forward with data-driven insights and forward-thinking technological strategies.",
    number: "04"
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-background relative" data-testid="section-services">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-sm font-medium tracking-[0.2em] text-primary uppercase mb-4">Our Expertise</h2>
            <p className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              We translate complexity into elegance.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <button className="flex items-center gap-3 text-sm tracking-wider uppercase text-foreground hover:text-primary transition-colors group">
              View Capabilities 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-background p-12 md:p-16 group hover:bg-card transition-colors duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 text-7xl font-serif text-muted/20 group-hover:text-primary/10 transition-colors duration-500 font-bold pointer-events-none">
                {service.number}
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-serif text-foreground mb-6 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </div>
              
              <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
