import React from 'react';
import { Sparkles, ArrowRight, Building, Layers, Activity, Tv } from 'lucide-react';
import HeroPMSDashboard from './HeroPMSDashboard';

export default function HeroSection({ onOpenDemo }) {
  return (
    <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-sky-50/70 via-slate-50/50 to-white">
      
      {/* Background Ambient Light-Blue Glow Behind Product Mockup */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-sky-400/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            
            {/* Small Glowing Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-[11px] font-bold tracking-wider uppercase mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
              <span>BUILT FOR MODERN HOSPITALITY</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4 font-heading">
              Run Your Property.{' '}
              <span className="gradient-text-sky block mt-1">
                Elevate Every Stay.
              </span>
            </h1>

            {/* Concise Hero Description (Cap width at 520px) */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed mb-6 max-w-[520px]">
              One connected platform for reservations, rooms, hotel operations, guest services and smart in-room experiences.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-6">
              <button
                onClick={onOpenDemo}
                className="group inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 px-7 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/35 transition-colors transition-shadow transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer font-heading select-none"
              >
                <span>Book a Demo</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-[3px] transition-transform duration-200 ease-out" />
              </button>
              
              <a
                href="#platform"
                className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-[#F8FBFF] border border-slate-300 hover:border-sky-400 px-6 py-3.5 rounded-xl shadow-2xs transition-colors duration-200 ease-out cursor-pointer select-none"
              >
                Explore the Platform
              </a>
            </div>

            {/* Sub-text below CTAs */}
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
              <Building className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
              <span>Built for hotels, resorts and growing hospitality groups.</span>
            </div>

            {/* 3 Benefit Indicators */}
            <div className="pt-5 border-t border-slate-200/80 w-full">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-800">
                
                <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/90 shadow-2xs">
                  <Layers className="w-3.5 h-3.5 text-sky-600 flex-shrink-0" />
                  <span>MULTI-PROPERTY CONTROL</span>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/90 shadow-2xs">
                  <Activity className="w-3.5 h-3.5 text-cyan-600 flex-shrink-0" />
                  <span>REAL-TIME OPERATIONS</span>
                </div>

                <div className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200/90 shadow-2xs">
                  <Tv className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>CONNECTED IN-ROOM EXPERIENCE</span>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Prominent Product Visualization */}
          <div className="lg:col-span-7 w-full relative">
            {/* Subtle blue radial gradient behind the dashboard */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-sky-400/15 rounded-full blur-[140px] pointer-events-none -z-10" />

            <HeroPMSDashboard />
          </div>

        </div>
      </div>
    </section>
  );
}
