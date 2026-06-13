import React from 'react';
import HeroStats from './HeroStats';
import HeroButtons from './HeroButtons';
import TradingDashboard from '../TradingDashboard';

interface HeroProps {
  onStartJourney: () => void;
  onExploreCourses: () => void;
}

export default function Hero({ onStartJourney, onExploreCourses }: HeroProps) {
  return (
    <div className="relative pt-6 pb-16 sm:pt-12 sm:pb-20 md:py-28 overflow-hidden border-b border-red-500/10">
      {/* Visual background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(227,30,36,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(227,30,36,0.015)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/[0.008] rounded-full filter blur-[140px] pointer-events-none" />
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-red-500/15 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-600/10 text-primary-red border border-red-500/15 rounded-full font-mono text-[9px] xs:text-[10px] uppercase font-bold tracking-widest leading-none shadow-md backdrop-blur-sm w-fit">
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="truncate">Pakistan's Leading Trading Authority</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-slate-950 tracking-tight leading-[1.1] md:leading-[1.05] max-w-xl">
              Two Powerful Paths. <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-primary-red relative">One Premier </span> Academy.
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-600 font-sans leading-relaxed max-w-xl">
              Professional Forex Trading (SMC & Institutional Strategies) and  Future-Ready Tech Skills (Development, Security, Marketing) Live on-site training in Islamabad with senior industry mentors.
            </p>

            <HeroButtons onStartJourney={onStartJourney} onExploreCourses={onExploreCourses} />
            <HeroStats />
          </div>

          <div className="lg:col-span-6 w-full mt-6 lg:mt-0">
            <div className="relative">
              <div className="absolute inset-x-2 -inset-y-2 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl opacity-5 blur-2xl pointer-events-none" />
              <TradingDashboard isHeroCompact={true} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
