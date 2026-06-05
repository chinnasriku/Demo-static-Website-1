import React from "react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 px-6 border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-serif text-3xl font-bold tracking-wider text-foreground block mb-6">
              AURELIUS
            </Link>
            <p className="text-muted-foreground max-w-sm font-light">
              A premium digital agency crafting timeless experiences for brands that demand excellence.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-medium tracking-widest uppercase text-foreground mb-6">Studio</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Work</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Expertise</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Journal</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-medium tracking-widest uppercase text-foreground mb-6">Connect</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">hello@aurelius.studio</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Aurelius Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
