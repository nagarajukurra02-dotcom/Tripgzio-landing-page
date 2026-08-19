import React, { useState } from 'react';
import {
  Calendar, BedDouble, UserCheck, User, Tv,
  Utensils, CheckCircle2, Receipt, LogOut, Star, Sparkles
} from 'lucide-react';

export default function HospitalityJourney() {
  const [activeStep, setActiveStep] = useState(4); // default selected step 05 (In-room TV)

  const journeySteps = [
    { num: '01', title: 'BOOKING', desc: 'Guest books room via OTA or direct web portal', icon: Calendar },
    { num: '02', title: 'ROOM ASSIGNMENT', desc: 'Front desk assigns room tier automatically', icon: BedDouble },
    { num: '03', title: 'CHECK-IN', desc: 'Instant check-in & key card generation', icon: UserCheck },
    { num: '04', title: 'GUEST PROFILE', desc: 'VIP tier & stay preferences recognized', icon: User },
    { num: '05', title: 'IN-ROOM EXPERIENCE', desc: 'Smart TV displays welcome screen & apps', icon: Tv },
    { num: '06', title: 'DINING & SERVICES', desc: 'In-room food orders routed to kitchen KDS', icon: Utensils },
    { num: '07', title: 'HOUSEKEEPING', desc: 'Real-time room cleaning & inspections', icon: CheckCircle2 },
    { num: '08', title: 'BILLING', desc: 'Automated folio charge posting & city ledger', icon: Receipt },
    { num: '09', title: 'CHECKOUT', desc: 'Express settlement & receipt generation', icon: LogOut },
    { num: '10', title: 'FEEDBACK', desc: 'EOD survey & loyalty score capture', icon: Star },
  ];

  return (
    <section className="py-24 bg-white text-slate-900 relative overflow-hidden border-b border-slate-200/80">

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>THE COMPLETE END-TO-END EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            One Connected Journey.{' '}
            <span className="gradient-text-sky block mt-1">From Booking to Goodbye.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Experience how TripGZIO keeps every single stage of the guest stay synchronized across teams, devices, and financial systems.
          </p>
        </div>

        {/* 10-Step Desktop Horizontal / Responsive Grid Timeline */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {journeySteps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;

            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${isSelected
                    ? 'bg-sky-600 text-white border-sky-600 shadow-lg scale-102 ring-1 ring-sky-400/50'
                    : 'bg-slate-50/80 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300 text-slate-700'
                  }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${isSelected ? 'bg-white text-sky-900 font-bold' : 'bg-slate-200 text-slate-700'
                    }`}>
                    {step.num}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-sky-600'}`} />
                </div>
                <h4 className="font-extrabold text-xs tracking-wider uppercase mb-1 font-heading">
                  {step.title}
                </h4>
                <p className={`text-[10px] leading-tight ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Step Spotlight Banner */}
        <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-2xl shadow-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white font-extrabold text-lg font-mono shadow-md shadow-sky-500/20">
              {journeySteps[activeStep].num}
            </div>
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-widest block">ACTIVATED STAGE</span>
              <h3 className="text-xl font-bold text-slate-900 font-heading">{journeySteps[activeStep].title}</h3>
              <p className="text-xs text-slate-600">{journeySteps[activeStep].desc}</p>
            </div>
          </div>

          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-4 py-2 rounded-xl border border-emerald-200 font-mono">
            TripGZIO PMS Connected ✓
          </span>
        </div>

      </div>
    </section>
  );
}


