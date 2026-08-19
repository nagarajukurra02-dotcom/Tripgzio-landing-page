import React from 'react';
import { Network, Building2, CreditCard, Shield, Tv, Sparkles, Globe } from 'lucide-react';

export default function IntegrationSection() {
  const nodes = [
    { title: 'Booking Channels', desc: 'OTA & Direct reservation sync', icon: Globe },
    { title: 'Payment Gateways', desc: 'Secure card & folio settlements', icon: CreditCard },
    { title: 'Hotel Hardware', desc: 'In-room TV screens & media hubs', icon: Tv },
    { title: 'Guest Services', desc: 'Digital dining & concierge requests', icon: Building2 },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
          <Network className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
          <span>OPEN ARCHITECTURE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
          Built for a Connected Hospitality Ecosystem.
        </h2>

        <p className="text-base text-slate-600 max-w-2xl mx-auto mb-12">
          TripGZIO PMS connects seamlessly across channels, payment processors, hardware systems, and staff tools. Integration activity can be monitored through real-time event and webhook visibility.
        </p>

        {/* Ecosystem Nodes Diagram Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/90 shadow-md hover:border-sky-300 hover:shadow-lg transition-all text-left backdrop-blur-2xl">
                <div className="p-3 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white font-bold w-10 h-10 flex items-center justify-center mb-4 shadow-md shadow-sky-500/20">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-base mb-1 font-heading">{node.title}</h4>
                <p className="text-xs text-slate-500">{node.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


