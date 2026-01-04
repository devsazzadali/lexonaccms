
import React from 'react';
import { useAppContext } from '../store';

const About: React.FC = () => {
  const { settings } = useAppContext();

  return (
    <div className="pt-40 pb-20 px-4 max-w-4xl mx-auto">
      <div className="space-y-12 animate-in fade-in duration-1000">
        <h1 className="text-5xl font-bold gradient-text">{settings.aboutTitle}</h1>
        
        {settings.aboutImage && (
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10">
            <img src={settings.aboutImage} className="w-full h-[400px] object-cover" alt="About" />
          </div>
        )}
        
        <div 
          className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-lg"
          dangerouslySetInnerHTML={{ __html: settings.aboutContent }}
        />
      </div>
    </div>
  );
};

export default About;
