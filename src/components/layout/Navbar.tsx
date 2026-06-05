import React from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(26, 39, 68, 0)", "rgba(26, 39, 68, 0.95)"]
  );
  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );
  const borderBottom = useTransform(
    scrollY,
    [0, 50],
    ["1px solid rgba(74, 85, 104, 0)", "1px solid rgba(74, 85, 104, 0.2)"]
  );

  return (
    <motion.nav
      style={{ backgroundColor, backdropFilter, borderBottom }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-wider text-foreground">
          AURELIUS
        </Link>
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a>
          <a href="#work" className="text-muted-foreground hover:text-primary transition-colors">Work</a>
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a>
        </div>
        <button
          data-testid="btn-get-in-touch"
          className="px-6 py-2.5 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors border border-primary/50"
        >
          Get in Touch
        </button>
      </div>
    </motion.nav>
  );
}
