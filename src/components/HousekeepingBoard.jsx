import React, { useState, useEffect } from 'react';
import { 
  BedDouble, CheckCircle2, RefreshCw, AlertCircle, Sparkles, 
  ArrowRight, ShieldCheck, UserCheck
} from 'lucide-react';

export default function HousekeepingBoard() {
  // Animate room 307 status transition: 0: Dirty, 1: Cleaning, 2: Ready
  const [room307State, setRoom307State] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoom307State((prev) => (prev + 1) % 3);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const getRoom307Details = () => {
    switch (room307State) {
      case 0:
        return { status: 'DIRTY', color: 'bg-amber-50 text-amber-800 border-amber-200', col: 'dirty' };
      case 1:
        return { status: 'CLEANING IN-PROGRESS', color: 'bg-sky-50 text-sky-800 border-sky-200', col: 'cleaning' };
      case 2:
        return { status: 'READY ✓ (INSPECTED)', color: 'bg-emerald-50 text-emerald-800 border-emerald-200', col: 'ready' };
      default:
        return { status: 'DIRTY', color: 'bg-amber-50 text-amber-800 border-amber-200', col: 'dirty' };
    }
  };

  const current307 = getRoom307Details();

  return (
    <section className="py-24 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <BedDouble className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>REAL-TIME HOUSEKEEPING DISPATCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Keep Every Room Ready.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Give housekeeping and front-desk teams a shared, real-time view of room readiness without manual phone calls or paper sheets.
          </p>
        </div>

        {/* Live Sync Banner Highlight */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500 text-white shadow-xs">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block">Synchronized Operations Demonstration</span>
              <span className="text-xs text-slate-600">Watch Room 307 automatically update status and notify Front Desk in real time.</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-xl border border-emerald-200 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-bold text-emerald-800 font-mono">Front Desk Instant Sync</span>
          </div>
        </div>

        {/* Kanban Board Container */}
        <div className="bg-slate-50/70 rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 backdrop-blur-2xl">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Column 1: DIRTY */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <span className="text-xs font-extrabold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> DIRTY (12)
                </span>
              </div>

              <div className="space-y-3">
                {current307.col === 'dirty' && (
                  <div className="p-4 bg-amber-50/80 rounded-xl border-2 border-amber-400 shadow-md animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-slate-900 text-base font-heading">Room 307</span>
                      <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded border border-amber-300">Checkout</span>
                    </div>
                    <p className="text-xs text-slate-600">Deluxe Twin — Needs Turnover</p>
                    <span className="mt-2 text-[10px] font-semibold text-amber-900 bg-amber-100 px-2 py-0.5 rounded block border border-amber-200">
                      Assigned to Maid Team B
                    </span>
                  </div>
                )}

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Room 214</span>
                    <span className="text-[10px] text-slate-500 font-mono">10m ago</span>
                  </div>
                  <p className="text-xs text-slate-500">Mid-stay Linen Refresh</p>
                </div>
              </div>
            </div>

            {/* Column 2: CLEANING */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <span className="text-xs font-extrabold text-sky-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" /> CLEANING (6)
                </span>
              </div>

              <div className="space-y-3">
                {current307.col === 'cleaning' && (
                  <div className="p-4 bg-sky-50/80 rounded-xl border-2 border-sky-400 shadow-md animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-slate-900 text-base font-heading">Room 307</span>
                      <span className="text-[10px] font-bold bg-sky-200 text-sky-900 px-2 py-0.5 rounded flex items-center gap-1 border border-sky-300">
                        <RefreshCw className="w-3 h-3 animate-spin" /> In Progress
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">Cleaner: Priya S. (Floor 3)</p>
                    <span className="mt-2 text-[10px] font-semibold text-sky-900 bg-sky-100 px-2 py-0.5 rounded block border border-sky-200">
                      Deep sanitization underway
                    </span>
                  </div>
                )}

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Room 408</span>
                    <span className="text-[10px] text-sky-700 font-semibold">15m elapsed</span>
                  </div>
                  <p className="text-xs text-slate-500">Suite Inspection</p>
                </div>
              </div>
            </div>

            {/* Column 3: READY */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <span className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> READY (42)
                </span>
              </div>

              <div className="space-y-3">
                {current307.col === 'ready' && (
                  <div className="p-4 bg-emerald-50/80 rounded-xl border-2 border-emerald-400 shadow-md animate-in fade-in zoom-in-95 duration-300">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-extrabold text-slate-900 text-base font-heading">Room 307</span>
                      <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Ready ✓
                      </span>
                    </div>
                    <p className="text-xs text-emerald-800 font-medium">Inspected by Supervisor</p>
                    
                    <div className="mt-3 p-2 bg-white rounded-lg border border-emerald-200 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold text-emerald-800 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-emerald-600" /> Front Desk Updated!
                      </span>
                      <span className="text-[9px] font-mono bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded border border-emerald-200">Synced</span>
                    </div>
                  </div>
                )}

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Room 102</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Available</span>
                  </div>
                  <p className="text-xs text-slate-500">Standard King</p>
                </div>
              </div>
            </div>

            {/* Column 4: OCCUPIED */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <span className="text-xs font-extrabold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> OCCUPIED (117)
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Room 502</span>
                    <span className="text-[10px] text-indigo-700 font-semibold">In-house</span>
                  </div>
                  <p className="text-xs text-slate-500">Aarav Mehta (Gold VIP)</p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Room 304</span>
                    <span className="text-[10px] text-indigo-700 font-semibold">In-house</span>
                  </div>
                  <p className="text-xs text-slate-500">Standard Double</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

