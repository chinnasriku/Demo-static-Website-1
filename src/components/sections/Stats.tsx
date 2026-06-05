import React, { useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { useRef } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated && nodeRef.current) {
      setHasAnimated(true);
      const node = nodeRef.current;
      
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          node.textContent = Math.round(value).toString() + suffix;
        }
      });
      
      return () => controls.stop();
    }
  }, [isInView, from, to, duration, suffix, hasAnimated]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
}

export function Stats() {
  return (
    <section className="py-24 bg-card border-y border-border" data-testid="section-stats">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-serif text-primary mb-2">
              <Counter from={0} to={340} suffix="+" />
            </div>
            <div className="text-sm tracking-widest text-muted-foreground uppercase">Projects</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-serif text-primary mb-2">
              <Counter from={0} to={12} />
            </div>
            <div className="text-sm tracking-widest text-muted-foreground uppercase">Years</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-serif text-primary mb-2">
              <Counter from={0} to={48} />
            </div>
            <div className="text-sm tracking-widest text-muted-foreground uppercase">Awards</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-serif text-primary mb-2">
              <Counter from={0} to={98} suffix="%" />
            </div>
            <div className="text-sm tracking-widest text-muted-foreground uppercase">Satisfaction</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
