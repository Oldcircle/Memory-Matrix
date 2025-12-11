import React from 'react';
import { Play, Activity, Cpu, ShieldCheck } from 'lucide-react';
import { Language } from '../types';
import { TEXT } from '../constants';

interface DashboardProps {
  lang: Language;
  onStart: () => void;
  setLang: (lang: Language) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ lang, onStart, setLang }) => {
  const t = TEXT[lang];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full p-6 relative z-10">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10 opacity-20">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-neon-cyan rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-80 h-80 bg-neon-pink rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-slate-700/30 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-slate-700/50 rounded-full rotate-45 border-dashed"></div>
      </div>

      {/* Language Switcher */}
      <div className="absolute top-6 right-6 flex gap-2">
        <button
          onClick={() => setLang(Language.EN)}
          className={`px-3 py-1 text-sm font-bold border ${lang === Language.EN ? 'bg-neon-cyan text-slate-900 border-neon-cyan' : 'text-slate-400 border-slate-700 hover:border-slate-500'} transition-all duration-300 rounded`}
        >
          EN
        </button>
        <button
          onClick={() => setLang(Language.CN)}
          className={`px-3 py-1 text-sm font-bold border ${lang === Language.CN ? 'bg-neon-cyan text-slate-900 border-neon-cyan' : 'text-slate-400 border-slate-700 hover:border-slate-500'} transition-all duration-300 rounded`}
        >
          中
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-md w-full text-center space-y-8 backdrop-blur-sm bg-slate-900/40 p-8 rounded-2xl border border-slate-700/50 shadow-2xl">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple tracking-wider animate-pulse-fast">
            {t.title}
          </h1>
          <p className="text-neon-pink font-mono tracking-widest text-sm md:text-base">
            [{t.subtitle}]
          </p>
        </div>

        <button
          onClick={onStart}
          className="group relative w-full py-4 px-8 bg-transparent overflow-hidden rounded-xl border-2 border-neon-cyan text-neon-cyan font-display font-bold text-xl tracking-widest transition-all duration-300 hover:bg-neon-cyan hover:text-slate-900 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] active:scale-95"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <Play className="w-6 h-6 fill-current" />
            {t.startGame}
          </span>
        </button>

        <div className="text-left bg-slate-800/50 p-6 rounded-lg border border-slate-700 space-y-4">
          <h3 className="text-slate-300 font-display font-bold flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-purple" />
            {t.howToPlay}
          </h3>
          <ul className="space-y-3 text-sm text-slate-400 font-body">
            <li className="flex items-start gap-3">
              <span className="mt-1 bg-slate-700 p-1 rounded"><Cpu size={14} className="text-neon-cyan" /></span>
              <span>{t.rule1}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 bg-slate-700 p-1 rounded"><ShieldCheck size={14} className="text-neon-pink" /></span>
              <span>{t.rule2}</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 bg-slate-700 p-1 rounded"><Play size={14} className="text-neon-purple" /></span>
              <span>{t.rule3}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-8 text-slate-500 text-xs font-mono">
        SYSTEM STATUS: ONLINE // V.1.0.4
      </div>
    </div>
  );
};
