import React from 'react';
import { Sparkles, ArrowRight, Building, PhoneCall } from 'lucide-react';

export default function DemoCTA({ onOpenDemo }) {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="relative rounded-3xl bg-slate-50/80 text-slate-900 p-8 sm:p-14 shadow-xl overflow-hidden border border-slate-200/90 backdrop-blur-2xl">
          
          {/* Glowing Radial Meshes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-400/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-6 border border-sky-200 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
              <span>EXPERIENCE THE FUTURE OF HOSPITALITY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6 font-heading">
              Ready to See TripGZIO In Action?
            </h2>

            <p className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
              Discover how TripGZIO can connect your property operations, teams and guest experiences into one seamless platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-base font-bold text-white bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 px-8 py-4 rounded-xl shadow-lg shadow-sky-500/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>BOOK A DEMO</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200/90 px-6 py-4 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                <PhoneCall className="w-4 h-4 text-sky-600" />
                <span>TALK TO OUR TEAM</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500">
              <Building className="w-4 h-4 text-sky-600" />
              <span>Built for hotels, resorts and growing hospitality businesses.</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}


