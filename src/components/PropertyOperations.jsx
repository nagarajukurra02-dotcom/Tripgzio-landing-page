import React, { useState, useEffect } from 'react';
import { 
  Activity, Clock, CheckCircle2, AlertTriangle, ArrowRight, 
  ConciergeBell, BedDouble, Utensils, Star, RefreshCw
} from 'lucide-react';

export default function PropertyOperations() {
  const [activeStep, setActiveStep] = useState(1); // 0: Assigned, 1: In Progress, 2: Completed

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: 'Assigned', time: '10:42 AM', desc: 'Dispatched to Housekeeping Team B' },
    { label: 'In Progress', time: '10:45 AM', desc: 'Attendant carrying item to Room 402' },
    { label: 'Completed ✓', time: '10:50 AM', desc: 'Guest acknowledged on Room TV & App' },
  ];

  return (
    <section id="operations" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Activity className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>REAL-TIME OPERATIONS COMMAND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            See What’s Happening.{' '}
            <span className="gradient-text-sky block mt-1">As It Happens.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Give property teams real-time visibility into guest requests, housekeeping status, food orders and daily operational performance.
          </p>
        </div>

        {/* Property Operations Dashboard */}
        <div className="bg-slate-50/70 text-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl mb-12 backdrop-blur-2xl">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-200/80 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200">
                <Activity className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-slate-900">Live Property Service Dispatch</h3>
                <p className="text-xs text-slate-500">Grand City Hotel — Real-Time Operations Telemetry</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200 uppercase">
                DISPATCH TELEMETRY
              </span>
              <span className="text-xs text-emerald-800 font-semibold flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> System Live
              </span>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 transition-all shadow-xs">
              <span className="text-xs font-medium text-slate-500 block mb-1">Current Occupancy</span>
              <span className="text-2xl font-extrabold text-slate-900 font-heading">78%</span>
              <span className="text-[11px] text-emerald-700 block mt-1">117 / 150 Rooms</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-amber-300 transition-all shadow-xs">
              <span className="text-xs font-medium text-slate-500 block mb-1">Pending Requests</span>
              <span className="text-2xl font-extrabold text-amber-600 font-heading">8</span>
              <span className="text-[11px] text-slate-500 block mt-1">Under SLA Target</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-teal-300 transition-all shadow-xs">
              <span className="text-xs font-medium text-slate-500 block mb-1">Housekeeping Success</span>
              <span className="text-2xl font-extrabold text-teal-600 font-heading">94.8%</span>
              <span className="text-[11px] text-teal-700 block mt-1">42 Rooms Inspected</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 transition-all shadow-xs">
              <span className="text-xs font-medium text-slate-500 block mb-1">Avg Resolution SLA</span>
              <span className="text-2xl font-extrabold text-sky-600 font-heading">08 min</span>
              <span className="text-[11px] text-sky-700 block mt-1">Target: &lt;15 mins</span>
            </div>
          </div>

          {/* Live Request Status Transition Visualizer */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-sky-100 text-sky-700 border border-sky-200">
                  <ConciergeBell className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base font-heading">Room 402</span>
                    <span className="text-xs bg-sky-100 text-sky-800 font-semibold px-2.5 py-0.5 rounded-full border border-sky-200">
                      Extra Towels Request
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">Submitted via Smart TV in Room 402</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">Resolution Time:</span>
                <span className="text-sm font-extrabold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 font-mono">
                  08 min total
                </span>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {steps.map((step, idx) => {
                const isActive = activeStep >= idx;
                const isCurrent = activeStep === idx;

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all duration-500 relative ${
                      isCurrent
                        ? 'bg-sky-50/80 border-sky-400 ring-1 ring-sky-300 shadow-md'
                        : isActive
                        ? 'bg-slate-50 border-slate-200/80'
                        : 'bg-slate-50/40 border-slate-200/40 opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                        Stage 0{idx + 1}
                      </span>
                      <span className="text-[11px] font-mono text-sky-700 font-semibold">{step.time}</span>
                    </div>

                    <h4 className={`text-base font-bold mb-1 ${isCurrent ? 'text-sky-800' : 'text-slate-900'}`}>
                      {step.label}
                    </h4>
                    <p className="text-xs text-slate-500">{step.desc}</p>

                    {isCurrent && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-sky-700 font-semibold animate-pulse">
                        <RefreshCw className="w-3 h-3 animate-spin" /> Live Processing...
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

