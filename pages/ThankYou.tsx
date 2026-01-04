
import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ArrowLeft, ExternalLink } from 'lucide-react';
import { UI_STRINGS } from '../constants';

const ThankYou: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="pt-40 pb-20 px-4 flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8 animate-bounce">
        <CheckCircle2 className="w-12 h-12 text-green-500" />
      </div>
      
      <h1 className="text-4xl font-bold mb-4">{UI_STRINGS.THANK_YOU}</h1>
      <p className="text-slate-400 max-w-lg mb-12 text-lg">
        {UI_STRINGS.VERIFYING_PAYMENT} <br />
        অর্ডার আইডি: <span className="text-sky-400 font-mono font-bold">#{orderId}</span>
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <a 
          href={`https://wa.me/8801307676697?text=Hello, I just placed an order with ID: ${orderId}. Please check.`}
          target="_blank"
          className="flex-1 bg-green-600 hover:bg-green-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-green-500/20 transition-all"
        >
          <MessageCircle className="w-5 h-5" /> সরাসরি হোয়াটসঅ্যাপ করুন
        </a>
        <Link 
          to="/dashboard"
          className="flex-1 glass py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
        >
          ড্যাশবোর্ড দেখুন <ExternalLink className="w-5 h-5" />
        </Link>
      </div>

      <Link to="/" className="mt-12 text-slate-500 hover:text-sky-400 flex items-center gap-2 text-sm transition-colors">
        <ArrowLeft className="w-4 h-4" /> হোম পেজে ফিরে যান
      </Link>
    </div>
  );
};

export default ThankYou;
