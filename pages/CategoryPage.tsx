
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../store';
import ProductCard from '../components/ProductCard';
import { ArrowLeft, Box } from 'lucide-react';

const CategoryPage: React.FC = () => {
  const { id } = useParams();
  const { products } = useAppContext();
  
  const filtered = products.filter(p => p.category === id);

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <Link to="/" className="text-sky-400 flex items-center gap-2 mb-4 hover:gap-3 transition-all">
            <ArrowLeft className="w-4 h-4" /> ফিরে যান
          </Link>
          <h1 className="text-4xl font-bold flex items-center gap-3"><Box className="text-sky-400"/> {id}</h1>
        </div>
        <div className="text-slate-500 font-bold">{filtered.length} টি প্রোডাক্ট</div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="text-center py-24 glass rounded-[3rem]">
          <p className="text-slate-400">এই ক্যাটাগরিতে কোনো প্রোডাক্ট নেই।</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
