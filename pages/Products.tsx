
import React, { useState } from 'react';
import { useAppContext } from '../store';
import ProductCard from '../components/ProductCard';
// Add Box to imports
import { Search, SlidersHorizontal, Filter, ChevronRight, Box } from 'lucide-react';

const Products: React.FC = () => {
  const { products, categories } = useAppContext();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState(10000);

  const filtered = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPrice = p.price <= priceRange;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="pt-40 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-8 shrink-0">
          <div className="glass p-8 rounded-[2.5rem] space-y-8 border-white/5 shadow-2xl">
            <h3 className="font-black text-xl flex items-center gap-2"><Filter className="w-5 h-5 text-sky-400"/> ফিল্টার</h3>
            
            <div className="space-y-4">
              <label className="text-xs font-black uppercase text-slate-500 tracking-widest">সার্চ</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input type="text" placeholder="খুঁজুন..." className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-sm focus:border-sky-500 transition-all outline-none" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-black uppercase text-slate-500 tracking-widest">ক্যাটাগরি</label>
              <div className="space-y-2">
                <button onClick={() => setActiveCategory('All')} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all font-bold ${activeCategory === 'All' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-lg' : 'text-slate-400 hover:text-white'}`}>সবগুলো</button>
                {categories.map(c => (
                  <button key={c.id} onClick={() => setActiveCategory(c.name)} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm transition-all font-bold ${activeCategory === c.name ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-lg' : 'text-slate-400 hover:text-white'}`}>{c.name}</button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black uppercase text-slate-500 tracking-widest">মূল্য</label>
                <span className="text-sky-400 text-xs font-black">৳{priceRange}</span>
              </div>
              <input type="range" min="0" max="20000" step="100" className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-sky-500" value={priceRange} onChange={e => setPriceRange(Number(e.target.value))} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-8 animate-in fade-in duration-700">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-black">শপ ক্যাটালগ</h1>
            <span className="bg-white/5 px-4 py-1 rounded-full text-slate-500 text-xs font-black tracking-widest">{filtered.length} টি আইটেম</span>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-32 glass rounded-[4rem] border-white/5">
              <Box className="w-16 h-16 text-slate-700 mx-auto mb-6 opacity-20" />
              <p className="text-slate-500 font-bold text-xl">কোনো প্রোডাক্ট পাওয়া যায়নি!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
