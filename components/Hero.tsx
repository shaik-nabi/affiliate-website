"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full"></div>
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full"></div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h4 className="label text-primary mb-6">Collection 2024 / Obsidian Series</h4>
              <h1 className="text-[--display-lg] leading-[0.9] mb-8">
                The Architecture <br />
                <span className="italic font-light">of Essential Gear</span>
              </h1>
              <p className="font-sans text-xl text-foreground/60 max-w-xl mb-10 leading-relaxed">
                Curating high-precision tools and lifestyle essentials for the modern pioneer. 
                Where engineering meets editorial aesthetics.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary flex items-center gap-2 group">
                  Explore Curations
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-secondary">
                  Our Philosophy
                </button>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-4 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden glass p-4"
            >
              <a
                href="https://amzn.to/3R3yPHZ"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-full bg-surface-highest rounded-xl flex items-end justify-center relative group overflow-hidden"
              >
                <img
                  src="/images/mens-madhubani-kurta.png"
                  alt="Men's Madhubani Printed Khadi Silk Kurta"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
                <div className="z-10 text-center p-8">
                  <p className="label opacity-60 mb-2">Featured Item</p>
                  <h3 className="text-2xl font-serif">Men&apos;s Madhubani Printed Khadi Silk Kurta</h3>
                  <div className="w-12 h-[1px] bg-primary mx-auto my-4"></div>
                  <p className="label font-bold text-primary">Rs. 929</p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-primary/40"></div>
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-primary/40"></div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
