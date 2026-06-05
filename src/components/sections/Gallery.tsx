import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Lumina",
    category: "E-Commerce / Brand",
    color: "bg-slate-800"
  },
  {
    title: "Vesper",
    category: "Fintech Platform",
    color: "bg-zinc-800"
  },
  {
    title: "Aethel",
    category: "Editorial Design",
    color: "bg-stone-800"
  },
  {
    title: "Nexus",
    category: "Web3 Protocol",
    color: "bg-neutral-800"
  }
];

export function Gallery() {
  return (
    <section id="work" className="py-32 px-6 bg-background" data-testid="section-gallery">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-sm font-medium tracking-[0.2em] text-primary uppercase mb-4">Selected Work</h2>
          <p className="text-4xl md:text-5xl font-serif text-foreground">
            A legacy of excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group cursor-pointer ${i === 1 || i === 2 ? 'md:mt-16' : ''}`}
            >
              <div className={`w-full aspect-[4/5] ${project.color} overflow-hidden relative mb-6 rounded-sm`}>
                {/* Abstract geometric decoration instead of image */}
                <div className="absolute inset-0 opacity-20 mix-blend-overlay flex items-center justify-center">
                  <motion.div 
                    className="w-3/4 h-3/4 border-[1px] border-white rounded-full"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                  <div className="absolute w-1/2 h-1/2 border-[1px] border-white/50 rotate-45" />
                </div>
                
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="px-6 py-3 border border-white text-white tracking-widest uppercase text-xs backdrop-blur-sm">View Case Study</span>
                </div>
              </div>
              <div>
                <div className="text-xs tracking-widest text-muted-foreground uppercase mb-2">{project.category}</div>
                <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
