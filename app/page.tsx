import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Men's Collection Section */}
      <section id="men" className="section-padding bg-surface-lowest/50">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h4 className="label text-primary mb-4">Men&apos;s Collection</h4>
              <h2 className="text-5xl font-serif mb-6 leading-tight">
                Refined Layers for <br />
                <span className="italic font-light text-foreground/80">Everyday Confidence</span>
              </h2>
              <div className="w-24 h-[1px] bg-primary/30"></div>
            </div>
            
            <button className="label group flex items-center gap-2 text-primary hover:text-foreground transition-colors">
              Explore Men&apos;s Wear <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products
              .filter((p) => p.category === "Apparel")
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* Women's Collection Section */}
      <section id="women" className="section-padding bg-surface-lowest">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h4 className="label text-primary mb-4">Women&apos;s Collection</h4>
              <h2 className="text-5xl font-serif mb-6 leading-tight">
                Timeless Elegance & <br />
                <span className="italic font-light text-foreground/80">Breathable Comfort</span>
              </h2>
              <div className="w-24 h-[1px] bg-primary/30"></div>
            </div>
            
            <button className="label group flex items-center gap-2 text-primary hover:text-foreground transition-colors">
              Explore Women&apos;s Wear <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products
              .filter((p) => p.category === "Women")
              .map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="container">
          <div className="glass rounded-[3rem] p-12 md:p-24 text-center relative z-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent opacity-50"></div>
            
            <div className="relative z-20 max-w-3xl mx-auto">
              <h4 className="label text-primary mb-8">Direct Affiliates</h4>
              <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-[1.1]">
                Quality is not an act, <br />
                <span className="italic">it is a habit.</span>
              </h2>
              <p className="font-sans text-lg text-foreground/50 mb-12 leading-relaxed">
                Every piece of gear we showcase is vetted for its engineering integrity, 
                aesthetic harmony, and professional utility. We curate so you can perform.
              </p>
              <div className="flex justify-center gap-12">
                <div className="text-center">
                  <p className="text-3xl font-serif mb-1">500+</p>
                  <p className="label opacity-40">Products Vetted</p>
                </div>
                <div className="w-[1px] h-12 bg-outline-variant"></div>
                <div className="text-center">
                  <p className="text-3xl font-serif mb-1">24k</p>
                  <p className="label opacity-40">Monthly Readers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-outline-variant">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <h2 className="font-serif text-3xl mb-8">Aura<span className="text-primary">.</span></h2>
              <p className="font-sans text-foreground/40 max-w-xs mb-8">
                Defining the intersection of performance engineering and editorial design since 2024.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Placeholder */}
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="label text-[10px]">IG</span>
                </div>
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="label text-[10px]">TW</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="label text-primary mb-8">Navigation</h4>
              <ul className="flex flex-col gap-4 opacity-50 font-sans">
                <li><a href="#" className="hover:text-primary transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Journal</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Archive</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="label text-primary mb-8">Legal</h4>
              <ul className="flex flex-col gap-4 opacity-50 font-sans">
                <li><a href="#" className="hover:text-primary transition-colors">Affiliate Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-outline-variant/10 gap-8">
            <p className="label text-[10px] opacity-20">© 2024 Aura Curator Atelier. All rights reserved.</p>
            <p className="label text-[10px] opacity-20">Designed with precision for the modern pioneer.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
