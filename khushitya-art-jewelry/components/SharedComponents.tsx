import React from 'react';
import { Product, WHATSAPP_NUMBER } from '../types';
import { ShoppingBag, MessageCircle, Heart } from 'lucide-react';

export const SectionHeader: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="text-center mb-16 animate-on-scroll">
    <h2 className="text-3xl md:text-5xl font-royal font-bold text-royal-800 mb-4 relative inline-block">
      {title}
      <div className="flex items-center justify-center gap-2 mt-2">
         <span className="h-[1px] w-12 bg-gold-400"></span>
         <span className="text-gold-500 text-xl">✦</span>
         <span className="h-[1px] w-12 bg-gold-400"></span>
      </div>
    </h2>
    {subtitle && <p className="text-slate-500 text-lg font-serif italic mt-2 tracking-wide">{subtitle}</p>}
  </div>
);

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const handleBuyNow = () => {
    // Exact requested format: "jb koi button ko clik kare thgu product kaa naam aur prize mnere paas ajaye"
    const message = `Namaste Khushitya Art, I want to buy your premium product: *${product.name}* \nPrice: ₹${product.price}.\nPlease confirm availability.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="group bg-white rounded-t-xl rounded-b-lg overflow-hidden shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-gold-200/50 border-b-4 border-gold-500 animate-on-scroll">
      <div className="relative overflow-hidden h-72">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-royal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-sm text-xs font-royal font-bold text-royal-800 shadow-sm tracking-wider uppercase border border-gold-200">
          {product.category.replace('_', ' ')}
        </div>
        
        <button className="absolute bottom-4 right-4 bg-white text-royal-700 p-2 rounded-full opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-gold-500 hover:text-white">
          <Heart size={20} />
        </button>
      </div>
      
      <div className="p-6 relative">
        <h3 className="text-xl font-royal font-bold text-slate-800 truncate mb-2 group-hover:text-royal-700 transition-colors">{product.name}</h3>
        <p className="text-slate-500 text-sm mb-6 font-sans line-clamp-2 min-h-[40px] leading-relaxed">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 uppercase tracking-widest">Price</span>
            <span className="text-2xl font-serif font-bold text-royal-800">₹{product.price}</span>
          </div>
          <button 
            onClick={handleBuyNow}
            className="hover-shine flex items-center gap-2 bg-royal-800 text-gold-100 px-5 py-2.5 rounded-sm text-sm font-bold tracking-wide hover:bg-royal-900 transition-colors shadow-lg shadow-royal-200"
          >
            <MessageCircle size={16} />
            BUY NOW
          </button>
        </div>
      </div>
    </div>
  );
};