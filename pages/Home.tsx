
import React from 'react';
import { FEATURES } from '../constants';
import { ArrowRight, TrendingUp, Zap, Box, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../store';
import { HomeSection, SectionBlock } from '../types';

const Home: React.FC = () => {
  const { products, settings, categories } = useAppContext();

  const renderBlock = (block: SectionBlock) => {
    const style: React.CSSProperties = {
      opacity: block.style?.opacity ?? 1,
      textAlign: block.style?.textAlign || 'center',
      marginTop: block.style?.marginTop || '0px'
    };

    switch (block.type) {
      case 'title':
        return <h2 key={block.id} style={style} className="text-4xl md:text-6xl font-black tracking-tight mb-4">{block.content}</h2>;
      case 'text':
        return <p key={block.id} style={style} className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">{block.content}</p>;
      case 'image':
        return (
          <div key={block.id} className="flex justify-center mb-8" style={style}>
            <img src={block.content} className="max-w-full rounded-3xl shadow-2xl border border-white/5" alt="Block Content" />
          </div>
        );
      case 'button':
        return (
          <div key={block.id} className="flex justify-center" style={style}>
            <Link to={block.link || "#"} className="gradient-bg px-10 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-sky-500/30 hover:scale-105 transition-transform">
              {block.content}
            </Link>
          </div>
        );
      default:
        return null;
    }
  };

  const renderSection = (section: HomeSection) => {
    switch (section.type) {
      case 'hero':
        return (
          <section key={section.id} className="relative px-4 pt-48 pb-40 text-center overflow-hidden min-h-[85vh] flex items-center justify-center bg-slate-950">
            {section.image && (
              <div className="absolute inset-0 z-0">
                <img src={section.image} className="w-full h-full object-cover" style={{ opacity: section.imageOpacity ?? 0.3 }} alt="Hero Bg" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950"></div>
              </div>
            )}
            <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <h1 className="text-5xl md:text-8xl font-black tracking-tight drop-shadow-2xl leading-tight">{section.title}</h1>
              <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed drop-shadow-lg font-medium">{section.subtitle}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to={section.buttonLink || "/products"} className="gradient-bg px-12 py-5 rounded-[2rem] font-black text-2xl shadow-2xl shadow-sky-500/40 hover:scale-105 transition-transform flex items-center gap-3">
                  {section.buttonText || 'অর্ডার করুন'} <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </section>
        );
      case 'custom_blocks':
        return (
          <section key={section.id} className="relative py-28 px-4 overflow-hidden bg-slate-900/40 border-y border-white/5">
            {section.image && (
               <div className="absolute inset-0 -z-10">
                 <img src={section.image} className="w-full h-full object-cover" style={{ opacity: section.imageOpacity ?? 0.1 }} />
               </div>
            )}
            <div className="max-w-6xl mx-auto space-y-6">
               {section.title && <h2 className="text-4xl font-black text-center mb-12 gradient-text">{section.title}</h2>}
               {section.blocks?.map(block => renderBlock(block))}
            </div>
          </section>
        );
      case 'categories':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 mb-28 mt-24">
            <h2 className="text-4xl font-black mb-14 flex items-center gap-4"><Box className="text-sky-400 w-10 h-10" /> {section.title || 'ক্যাটাগরি সমূহ'}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {categories.map((cat) => (
                <Link to={`/category/${cat.name}`} key={cat.id} className="group relative glass rounded-[3rem] aspect-square overflow-hidden hover:border-sky-500/40 transition-all shadow-2xl">
                  <img src={cat.image} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700" alt={cat.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 bg-sky-500/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-md border border-white/10 group-hover:scale-110 transition-transform">
                      <Zap className="text-sky-400 w-8 h-8" />
                    </div>
                    <span className="font-black text-2xl text-white group-hover:text-sky-400 transition-colors drop-shadow-xl">{cat.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      case 'trending':
        const trending = products.filter(p => p.isTrending).slice(0, 4);
        if (trending.length === 0 && products.length === 0) return null;
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 mb-28">
            <h2 className="text-4xl font-black flex items-center gap-4 mb-14"><TrendingUp className="text-amber-400 w-10 h-10" /> {section.title || 'সেরা পণ্য'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {(trending.length ? trending : products.slice(0, 4)).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        );
      case 'offer':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 mb-28">
            <div className="relative rounded-[4rem] overflow-hidden glass min-h-[400px] flex items-center justify-center text-center p-12 border border-white/10 group shadow-[0_0_100px_rgba(14,165,233,0.15)]">
              {section.image && <img src={section.image} className="absolute inset-0 w-full h-full object-cover" style={{ opacity: section.imageOpacity ?? 0.3 }} />}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent"></div>
              <div className="relative z-10 max-w-3xl space-y-8 animate-in fade-in duration-1000">
                <div className="inline-block bg-sky-500/10 text-sky-400 px-6 py-2 rounded-full text-xs font-black uppercase tracking-[0.3em] border border-sky-500/20 mb-4">Limited Offer</div>
                <h2 className="text-5xl md:text-7xl font-black leading-tight">{section.title}</h2>
                <p className="text-slate-300 text-xl font-bold max-w-2xl mx-auto">{section.subtitle}</p>
                <Link to={section.buttonLink || "/products"} className="inline-block gradient-bg px-14 py-5 rounded-[2rem] font-black text-xl shadow-2xl shadow-sky-500/40 hover:scale-110 active:scale-95 transition-all">{section.buttonText || 'অফার দেখুন'}</Link>
              </div>
            </div>
          </section>
        );
      case 'reviews':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 mb-28 bg-white/5 rounded-[4rem] py-24 border border-white/5">
             <div className="text-center mb-16 space-y-4">
                <h2 className="text-4xl font-black gradient-text">{section.title || 'গ্রাহকদের মতামত'}</h2>
                <p className="text-slate-400 font-bold">{section.subtitle || 'আমাদের সার্ভিসের ব্যাপারে গ্রাহকরা কি বলছেন'}</p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {(section.reviews || []).map((rev) => (
                   <div key={rev.id} className="glass p-10 rounded-[3rem] border-white/5 relative group hover:bg-white/10 transition-all">
                      <Quote className="absolute top-8 right-8 w-12 h-12 text-sky-400/10 group-hover:text-sky-400/20 transition-all" />
                      <div className="flex gap-1 mb-6">
                        {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />)}
                      </div>
                      <p className="text-slate-200 leading-relaxed font-bold italic mb-8">"{rev.comment}"</p>
                      <div className="flex items-center gap-4">
                         <img src={rev.avatar} className="w-12 h-12 rounded-full border-2 border-sky-500/20" alt={rev.name} />
                         <div>
                            <div className="font-black text-white">{rev.name}</div>
                            <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Verified Customer</div>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </section>
        );
      case 'all':
        return (
          <section key={section.id} className="max-w-7xl mx-auto px-4 mb-28">
            <div className="flex items-end justify-between mb-14">
              <h2 className="text-4xl font-black">{section.title || 'সবগুলো প্রোডাক্ট'}</h2>
              <Link to="/products" className="text-sky-400 font-black flex items-center gap-2 hover:gap-3 transition-all">সব দেখুন <ArrowRight className="w-5 h-5" /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        );
      default: return null;
    }
  };

  return (
    <div className="pb-28">
      {settings.homeSections.map(section => renderSection(section))}
      
      {/* Global Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 bg-slate-900/30 rounded-[4rem] border border-white/5 mb-28">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {FEATURES.map((feature, i) => (
            <div key={i} className="text-center space-y-6 p-6 group">
              <div className="w-24 h-24 gradient-bg mx-auto rounded-[2rem] flex items-center justify-center shadow-2xl shadow-sky-500/40 group-hover:rotate-6 transition-transform">{feature.icon}</div>
              <h3 className="text-2xl font-black">{feature.title}</h3>
              <p className="text-slate-400 text-sm font-bold leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
