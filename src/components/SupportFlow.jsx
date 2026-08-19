import React from 'react';
import { HelpCircle, ArrowRight, CheckCircle2, Clock, ShieldCheck, LifeBuoy } from 'lucide-react';

export default function SupportFlow() {
  const escalationSteps = [
    { title: '01. Reception Level', desc: 'Front desk agents raise ticket on PMS' },
    { title: '02. Property Level', desc: 'General manager reviews & assigns internally' },
    { title: '03. Organization Level', desc: 'Group HQ handles cross-property requests' },
    { title: '04. TripGZIO Support', desc: 'Direct 24/7 technical team escalation' },
  ];

  const statuses = [
    { label: 'Pending', color: 'bg-amber-50 text-amber-800 border-amber-200' },
    { label: 'In Progress', color: 'bg-sky-50 text-sky-800 border-sky-200' },
    { label: 'Completed', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
    { label: 'Reopened', color: 'bg-purple-50 text-purple-800 border-purple-200' },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <LifeBuoy className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>OPERATIONAL SUPPORT SYSTEM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Support That Follows Your Operations.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Raise, track and escalate support requests through a structured 4-tier support workflow.
          </p>
        </div>

        {/* Escalation Hierarchy Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-10">
          {escalationSteps.map((step, idx) => (
            <div key={idx} className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-sky-300 transition-all backdrop-blur-2xl">
              <span className="text-xs font-extrabold text-sky-700 block mb-1 font-mono">{step.title}</span>
              <p className="text-xs text-slate-700">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Status Pills */}
        <div className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold backdrop-blur-2xl shadow-md">
          <span className="text-slate-700">Track ticket lifecycle with live statuses:</span>
          <div className="flex flex-wrap gap-2">
            {statuses.map((st, idx) => (
              <span key={idx} className={`px-3.5 py-1 rounded-full ${st.color} border font-bold shadow-xs`}>
                {st.label}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}


