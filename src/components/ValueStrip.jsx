import React, { useState, useEffect } from 'react';
import { Layers, Eye, HeartHandshake, TrendingUp, Building2, BedDouble, ShieldCheck, Star } from 'lucide-react';

export default function ValueStrip() {
  const [stats, setStats] = useState({
    hotels: 0,
    rooms: 0,
    uptime: 0,
    rating: 0
  });

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setStats({
        hotels: Math.round(150 * easeProgress),
        rooms: Math.round(25000 * easeProgress),
        uptime: (99.98 * easeProgress).toFixed(2),
        rating: (4.9 * easeProgress).toFixed(1)
      });

      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const trustStats = [
    {
      label: 'Hotels & Resorts',
      value: `${stats.hotels}+`,
      subtext: 'Trust TripGZIO PMS',
      icon: Building2,
      color: 'text-sky-600 bg-sky-50 border-sky-200'
    },
    {
      label: 'Rooms Connected',
      value: `${stats.rooms.toLocaleString()}+`,
      subtext: 'Live operations',
      icon: BedDouble,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      label: 'Platform Uptime',
      value: `${stats.uptime}%`,
      subtext: 'Enterprise SLA',
      icon: ShieldCheck,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
    {
      label: 'Guest Rating',
      value: `${stats.rating} / 5`,
      subtext: '4.9★ Average score',
      icon: Star,
      color: 'text-amber-600 bg-amber-50 border-amber-200'
    }
  ];

  const valueItems = [
    {
      icon: Layers,
      title: 'ONE CONNECTED PLATFORM',
      subtitle: 'Bring hotel operations together.',
      color: 'text-sky-600 bg-sky-50 border-sky-200',
    },
    {
      icon: Eye,
      title: 'REAL-TIME VISIBILITY',
      subtitle: 'Know what’s happening across your property.',
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200',
    },
    {
      icon: HeartHandshake,
      title: 'BETTER GUEST EXPERIENCES',
      subtitle: 'Connect service and stay experiences.',
      color: 'text-teal-600 bg-teal-50 border-teal-200',
    },
    {
      icon: TrendingUp,
      title: 'BUILT TO SCALE',
      subtitle: 'From one property to multiple locations.',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
  ];

  return (
    <div className="bg-white text-slate-900 py-12 border-y border-slate-200/80 relative z-10 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TRUST STATISTICS GRID */}
        <div className="mb-10">
          <div className="text-center mb-6">
            <span className="text-[11px] font-extrabold tracking-widest text-slate-500 uppercase font-mono">
              TRUSTED BY LEADING HOSPITALITY BRANDS
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {trustStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:bg-white hover:shadow-md transition-colors transition-shadow duration-200 ease-out flex flex-col items-start"
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider font-heading">
                      {stat.label}
                    </span>
                    <div className={`p-2 rounded-xl ${stat.color} border`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    {stat.subtext}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CORE PLATFORM ADVANTAGES */}
        <div className="pt-8 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-sky-300 hover:bg-white hover:shadow-sm transition-colors transition-shadow duration-200 ease-out group"
              >
                <div className={`p-3 rounded-xl ${item.color} flex-shrink-0 shadow-2xs`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold tracking-wider text-sky-700 uppercase mb-1 font-heading">
                    {item.title}
                  </h4>
                  <p className="text-sm font-medium text-slate-700 leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
