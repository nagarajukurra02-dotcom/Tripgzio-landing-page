import React from 'react';
import { Layers, HeartHandshake, Tv, Activity, Building2, Sliders, Sparkles } from 'lucide-react';

export default function WhyTripGZIO() {
  const cards = [
    {
      icon: Layers,
      title: 'CONNECTED OPERATIONS',
      desc: 'Bring front desk, housekeeping, kitchen and guest services closer together into one unified system.',
    },
    {
      icon: HeartHandshake,
      title: 'GUEST-CENTRIC EXPERIENCE',
      desc: 'Keep guest profiles, stay history, VIP preferences, and service requests connected throughout every stay.',
    },
    {
      icon: Tv,
      title: 'SMARTER IN-ROOM EXPERIENCE',
      desc: 'Extend hotel services, dining orders, and concierge requests directly to the in-room guest TV screen.',
    },
    {
      icon: Activity,
      title: 'REAL-TIME VISIBILITY',
      desc: 'Monitor property occupancy, guest service SLA, food orders, hardware devices, and daily revenue metrics.',
    },
    {
      icon: Building2,
      title: 'MULTI-PROPERTY READY',
      desc: 'Maintain centralized oversight and portfolio reporting across growing hotel and resort locations.',
    },
    {
      icon: Sliders,
      title: 'BUILT FOR YOUR PROPERTY',
      desc: 'Configure operational capabilities around the exact way each individual hotel or resort property operates.',
    },
  ];

  return (
    <section id="why-tripgzio" className="py-24 md:py-28 bg-white relative overflow-hidden border-b border-slate-200/80">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-sky-400/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>THE TRIPGZIO ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Hospitality Works Better.{' '}
            <span className="gradient-text-sky block mt-1">When Everything Works Together.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Discover why hotel owners, resort managers, and hospitality groups choose TripGZIO PMS to run modern property operations.
          </p>
        </div>

        {/* 6 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-50/70 border border-slate-200/90 border-t-2 border-t-sky-500/80 hover:border-sky-400 hover:bg-white hover:shadow-xl hover:shadow-sky-500/10 transition-colors transition-shadow duration-200 ease-out group select-none relative overflow-hidden"
              >
                <div className="p-3.5 rounded-2xl bg-sky-100/90 text-sky-700 border border-sky-200/80 w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 group-hover:shadow-[0_0_15px_rgba(2,132,199,0.35)] transition-colors transition-shadow duration-200 ease-out shadow-2xs">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-wider uppercase mb-3 font-heading">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
