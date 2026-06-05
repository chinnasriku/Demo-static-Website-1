import React from "react";
import { motion } from "framer-motion";

export function Marquee() {
  const words = [
    "Strategy", "Design", "Engineering", "Innovation",
    "Strategy", "Design", "Engineering", "Innovation",
    "Strategy", "Design", "Engineering", "Innovation"
  ];

  return (
    <div className="py-12 bg-primary overflow-hidden flex" data-testid="section-marquee">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
        className="flex whitespace-nowrap"
      >
        {words.map((word, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="text-4xl md:text-5xl font-serif text-primary-foreground font-bold tracking-wider uppercase">
              {word}
            </span>
            <div className="w-3 h-3 bg-primary-foreground rounded-full mx-8 opacity-50" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
