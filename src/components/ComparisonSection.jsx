import React from 'react';
import { XCircle, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ComparisonSection() {
  const disconnectedPoints = [
    'Separate, siloed operational views across departments',
    'Manual phone call coordination between front desk & housekeeping',
    'Limited visibility into in-room dining orders & prep timers',
    'Disconnected guest profiles with missing stay history',
    'Standalone in-room TVs with no guest service connectivity',
  ];

  const connectedPoints = [
    'Unified property-wide operational command center',
    'Real-time automated room status & instant maid task sync',
    'Direct Kitchen Display System (KDS) order tracking & room posting',
    'Connected guest CRM with VIP tier recognition & preferences',
    'Integrated Smart TV in-room guest ordering & service requests',
  ];

  return (
    <section className="py-24 bg-white border-y border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>OPERATIONAL TRANSFORMATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Move Beyond Disconnected Hotel Operations.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            See how shifting from fragmented hotel software to a connected hospitality platform transforms daily staff productivity and guest satisfaction.
          </p>
        </div>

        {/* Side by Side Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Disconnected Card */}
          <div className="bg-rose-50/50 rounded-3xl p-8 border border-rose-200 shadow-md relative backdrop-blur-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-xs font-bold uppercase tracking-wider mb-6 border border-rose-200">
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>DISCONNECTED WORKFLOWS</span>
            </div>

            <ul className="space-y-4">
              {disconnectedPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connected Card */}
          <div className="bg-slate-50/70 text-slate-900 rounded-3xl p-8 border border-sky-300 shadow-xl relative overflow-hidden backdrop-blur-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-400/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-6 border border-sky-200">
                <CheckCircle2 className="w-4 h-4 text-sky-600 animate-pulse" />
                <span>CONNECTED WITH TRIPGZIO</span>
              </div>

              <ul className="space-y-4">
                {connectedPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-900 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}


