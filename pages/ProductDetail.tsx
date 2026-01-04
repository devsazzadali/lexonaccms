
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../store';
import { Star, ShieldCheck, Truck, RefreshCcw, ArrowRight, Zap, MessageCircle, ChevronLeft, ChevronRight, Package } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { productId } = useParams();
  const { products, settings } = useAppContext();
  const product = products.find(p => p.id === productId);

  const [activeImage, setActiveImage] = useState(product?.image || '');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  
  if (!product) return <div className="pt-40 text-center font-bold text-slate-500">প্রোডাক্ট পাওয়া যায়নি!</div>;

  const gallery = [product.image, ...(product.gallery || [])];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: 'scale(1.8)',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: 'center',
      transform: 'scale(1)',
    });
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto animate-in fade-in duration-700">
      <div className="mb-8">
        <Link to="/products" className="text-slate-500 hover:text-sky-400 font-bold flex items-center gap-2 transition-all">
          <ChevronLeft className="w-5 h-5" /> শপে ফিরে যান
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Gallery */}
        <div className="space-y-6">
          <div 
            className="relative aspect-square glass rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl cursor-zoom-in group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-200 ease-out"
              style={zoomStyle}
            />
            {product.isTrending && (
              <div className="absolute top-6 left-6 bg-amber-500 text-white px-5 py-2 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-2">
                <Zap className="w-3 h-3 fill-white" /> Trending Choice
              </div>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {gallery.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(img)}
                className={`w-24 h-24 rounded-3xl overflow-hidden shrink-0 border-2 transition-all p-1 glass ${activeImage === img ? 'border-sky-500 scale-105 shadow-lg shadow-sky-500/20' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover rounded-2xl" alt={`gallery-${i}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-sky-500/10 text-sky-400 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-sky-500/20">
                {product.category}
              </span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < (product.rating || 5) ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />
                ))}
                <span className="text-xs font-bold text-slate-500 ml-2">({product.reviewCount || 0} রিভিউ)</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black leading-tight text-white">{product.name}</h1>
            
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-black gradient-text">৳{product.price}</span>
              <span className="text-slate-500 line-through text-xl">৳{product.price + Math.round(product.price * 0.2)}</span>
            </div>
          </div>

          <div className="glass p-8 rounded-[2.5rem] border-white/5 bg-white/5 space-y-6 shadow-xl">
             <p className="text-slate-300 leading-relaxed text-lg">
                {product.description || "এই অসাধারণ প্রোডাক্টটি আপনার ডিজিটাল ক্যারিয়ার বা বিজনেসে যোগ করবে এক নতুন মাত্রা। মানসম্মত এবং ভেরিফাইড প্রোডাক্ট পেতে আজই অর্ডার করুন।"}
             </p>

             <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-2">
                   <ShieldCheck className="w-6 h-6 text-sky-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">নিরাপদ পেমেন্ট</span>
                </div>
                <div className="bg-slate-900/50 p-5 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-2">
                   <Package className="w-6 h-6 text-amber-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">অরিজিনাল পণ্য</span>
                </div>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to={`/checkout/${product.id}`}
              className="flex-[2] gradient-bg py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-sky-500/30 hover:scale-[1.02] active:scale-95 transition-all text-white"
            >
              এখনই অর্ডার করুন <ArrowRight className="w-6 h-6" />
            </Link>
            <a 
              href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=আমি ${product.name} সম্পর্কে জানতে আগ্রহী`}
              target="_blank"
              className="flex-1 glass py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all border-white/10 shadow-xl"
            >
              <MessageCircle className="w-6 h-6 text-[#25D366]" /> সাপোর্ট
            </a>
          </div>

          <div className="pt-8 space-y-4 border-t border-white/5">
             <div className="flex items-center gap-4 text-slate-400 font-bold">
                <Truck className="w-5 h-5 text-sky-400" /> 
                <span className="text-sm">সমগ্র বাংলাদেশে দ্রুত ডেলিভারি</span>
             </div>
             <div className="flex items-center gap-4 text-slate-400 font-bold">
                <RefreshCcw className="w-5 h-5 text-sky-400" /> 
                <span className="text-sm">৭ দিনের রিটার্ন গ্যারান্টি</span>
             </div>
          </div>
        </div>
      </div>
      
      {/* Featured Review */}
      {product.latestReview && (
         <div className="mt-24 glass p-12 rounded-[3.5rem] border-white/5 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 p-12 opacity-5"><Star className="w-32 h-32 text-amber-500 fill-amber-500" /></div>
            <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
               <div className="w-20 h-20 rounded-full border-4 border-sky-500/20 p-1 bg-slate-900 shadow-2xl">
                  <img src={product.reviewerImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} className="w-full h-full rounded-full object-cover" alt="Reviewer" />
               </div>
               <div className="flex gap-1 justify-center">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />)}
               </div>
               <p className="text-2xl font-bold italic text-slate-200">"{product.latestReview}"</p>
               <div className="text-sky-400 font-black tracking-widest uppercase text-xs">Verified Customer Review</div>
            </div>
         </div>
      )}
    </div>
  );
};

export default ProductDetail;
