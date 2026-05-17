"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    brand: string;
    price: string;
    rating: number;
    category: string;
    image?: string;
    link?: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div className="glass rounded-2xl overflow-hidden p-3 transition-all duration-500 group-hover:bg-surface-high">
        {/* Image Container */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-lowest mb-4">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          {/* Main Image or Placeholder */}
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-12">
              <div className="w-full h-full border border-outline-variant/30 rounded-full flex items-center justify-center">
                <span className="label text-[10px] opacity-20">{product.category}</span>
              </div>
            </div>
          )}
          
          {/* Action Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            {product.link ? (
              <a 
                href={product.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 scale-90 group-hover:scale-100 transition-all"
              >
                View Gear <ExternalLink size={16} />
              </a>
            ) : (
              <button className="btn-primary flex items-center gap-2 scale-90 group-hover:scale-100 transition-all">
                View Gear <ExternalLink size={16} />
              </button>
            )}
          </div>

          <div className="absolute top-4 left-4">
            <span className="label bg-surface-high/80 backdrop-blur px-2 py-1 rounded text-[10px]">
              {product.brand}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="px-2 pb-2">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-serif text-lg leading-tight group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <span className="label font-bold text-primary">{product.price}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={12} 
                  fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                  className={i < Math.floor(product.rating) ? "" : "opacity-20"}
                />
              ))}
            </div>
            <span className="label text-[10px] opacity-40">{product.rating}</span>
          </div>

          <p className="label text-[10px] opacity-20 border-t border-outline-variant pt-3">
            Affiliate selection • Est. Delivery 2 days
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
