
import React from 'react';
import { useAppContext } from '../store';
import { Facebook, Mail, MapPin, Phone, MessageCircle, Twitter, Instagram, Linkedin, Globe, ShieldCheck } from 'lucide-react';

const iconMap: Record<string, any> = {
  facebook: <Facebook />,
  whatsapp: <MessageCircle />,
  twitter: <Twitter />,
  instagram: <Instagram />,
  linkedin: <Linkedin />
};

const Footer: React.FC = () => {
  const { settings } = useAppContext();
  const activeGateways = settings.paymentGateways.filter(g => g.isActive);

  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold gradient-text">{settings.siteName}</h2>
          <p className="text-slate-400 text-sm leading-relaxed">{settings.footerIntro}</p>
          
          {/* Payment Logos */}
          <div className="space-y-3">
             <div className="text-[10px] font-black uppercase text-slate-600 tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-3 h-3"/> পেমেন্ট সাপোর্ট
             </div>
             <div className="flex flex-wrap gap-2">
                {activeGateways.map(pg => (
                  <div key={pg.id} className="bg-white/5 p-1.5 rounded-lg border border-white/5" title={pg.name}>
                     <img src={pg.logo} className="h-4 w-auto grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-6">গুরুত্বপূর্ণ লিঙ্ক</h3>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li><a href="#/about" className="hover:text-sky-400">আমাদের সম্পর্কে</a></li>
            <li><a href="#" className="hover:text-sky-400">প্রাইভেসি পলিসি</a></li>
            <li><a href="#" className="hover:text-sky-400">টার্মস & রিফান্ড</a></li>
            <li><a href="#/dashboard" className="hover:text-sky-400">অর্ডার ট্র্যাকিং</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-6">যোগাযোগ</h3>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li className="flex items-start gap-3"><Phone className="w-5 h-5 text-sky-400 shrink-0" /><span>{settings.whatsappNumber}</span></li>
            <li className="flex items-start gap-3"><Mail className="w-5 h-5 text-sky-400 shrink-0" /><span>{settings.email}</span></li>
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-sky-400 shrink-0" /><span>{settings.location}</span></li>
          </ul>
        </div>

        {settings.showNewsletter && (
          <div>
            <h3 className="font-bold mb-6">নিউজলেটার</h3>
            <p className="text-slate-400 text-sm mb-4">অফার পেতে সাবস্ক্রাইব করুন।</p>
            <div className="flex gap-2">
              <input type="email" placeholder="ইমেইল" className="bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-sm w-full outline-none focus:border-sky-500" />
              <button className="gradient-bg px-4 py-2 rounded-xl text-sm font-bold">যোগ দিন</button>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-bold">
        <span>{settings.copyrightText}</span>
        <div className="flex gap-4">
             {settings.socialMedia.map((social, i) => (
               <a key={i} href={social.url} target="_blank" className="hover:text-sky-400 transition-all">
                 {social.platform}
               </a>
             ))}
             {settings.facebookUrl && (
               <a href={settings.facebookUrl} target="_blank" className="hover:text-sky-400 transition-all">
                 Facebook
               </a>
             )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
