
import React from 'react';
import { Product } from '../types';
import { Star, ArrowRight, Zap, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const renderStars = (rating: number = 0) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3 h-3 ${
              star <= Math.round(rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-600 fill-transparent'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="group glass rounded-[2.5rem] overflow-hidden hover:scale-[1.03] transition-all duration-500 flex flex-col h-full border border-white/5 hover:border-sky-500/40 shadow-xl hover:shadow-sky-500/10">
      <Link to={`/product/${product.id}`} className="relative h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-125 group-hover:rotate-2"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="glass px-3 py-1.5 rounded-xl text-[9px] font-black text-sky-400 uppercase tracking-widest backdrop-blur-xl border border-white/10 shadow-lg">
            {product.category}
          </div>
          {product.isTrending && (
            <div className="bg-amber-500 px-3 py-1.5 rounded-xl text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-1 shadow-lg shadow-amber-500/20">
              <Zap className="w-2.5 h-2.5 fill-white animate-pulse"/> Trending
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-7 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {renderStars(product.rating)}
            <span className="text-[10px] font-black text-slate-500">
              ({product.reviewCount || 0})
            </span>
          </div>
          <div className="text-2xl font-black text-sky-400">৳{product.price}</div>
        </div>

        <Link to={`/product/${product.id}`} className="text-lg font-black mb-3 group-hover:text-sky-400 transition-colors line-clamp-1 leading-tight">
          {product.name}
        </Link>
        
        {product.latestReview && (
          <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/5 relative group-hover:bg-sky-500/5 transition-colors group-hover:border-sky-500/20">
            <div className="flex gap-3 items-center">
              {product.reviewerImage && (
                <img src={product.reviewerImage} className="w-8 h-8 rounded-full border border-white/20 object-cover shrink-0 shadow-md" alt="Reviewer" />
              )}
              <div className="min-w-0">
                <p className="text-[10px] text-slate-400 italic leading-relaxed line-clamp-2">
                  "{product.latestReview}"
                </p>
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-auto flex gap-2">
          <Link 
            to={`/product/${product.id}`}
            className="flex-1 bg-white/5 hover:bg-white/10 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-all active:scale-95 border border-white/5"
          >
            বিস্তারিত দেখুন
          </Link>
          <Link 
            to={`/checkout/${product.id}`}
            className="flex-1 gradient-bg py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.05] active:scale-95 text-white"
          >
            অর্ডার করুন <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
