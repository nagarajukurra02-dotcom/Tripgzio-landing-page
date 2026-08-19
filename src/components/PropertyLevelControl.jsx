import React, { useState } from 'react';
import { Sliders, CheckCircle, XCircle, Shield, Sparkles, Hotel } from 'lucide-react';

export default function PropertyLevelControl() {
  const [capabilities, setCapabilities] = useState({
    reservations: true,
    housekeeping: true,
    guestServices: true,
    kitchen: true,
    dailyReports: true,
    ratePlans: true,
    nightAudit: true,
    customerCare: true,
    smartTV: true,
    cityLedger: false,
  });

  const toggleCapability = (key) => {
    setCapabilities((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const featureList = [
    { key: 'reservations', label: 'Reservations & Check-in', desc: 'Manage room bookings & front desk workflows' },
    { key: 'housekeeping', label: 'Housekeeping Sync', desc: 'Real-time room status tracking & maid tasking' },
    { key: 'guestServices', label: 'Guest Services', desc: 'In-house guest requests & concierge ticket routing' },
    { key: 'kitchen', label: 'Kitchen (KDS)', desc: 'Order ticket management & room dining fulfillment' },
    { key: 'dailyReports', label: 'Daily Operations Reports', desc: 'Automated EOD summary & financial audit PDFs' },
    { key: 'ratePlans', label: 'Rate Plans & Dynamic Pricing', desc: 'Seasonal pricing calendar & room tier adjustments' },
    { key: 'nightAudit', label: 'Night Audit Automated Workflow', desc: '4-step EOD charge posting & folio reconciliation' },
    { key: 'customerCare', label: 'Customer Care & Support', desc: 'Direct ticket escalation to property management' },
    { key: 'smartTV', label: 'Smart TV In-Room App', desc: 'Guest in-room screen apps, streaming & services' },
    { key: 'cityLedger', label: 'City Ledger Corporate Accounts', desc: 'Company credit balances & post-stay invoicing' },
  ];

  return (
    <section className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              <Sliders className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
              <span>GRANULAR CONTROL SYSTEM</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
              Give Every Property{' '}
              <span className="gradient-text-sky block mt-1">The Tools It Needs.</span>
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Configure the right operational capabilities for each property based on its size, amenities, and service model — while maintaining central organization oversight.
            </p>

            <div className="space-y-4 border-t border-slate-200/80 pt-6">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-sky-100 text-sky-700 mt-0.5 border border-sky-200">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Tailored Capability Modules</h4>
                  <p className="text-xs text-slate-600">Enable boutique resort dining without cluttering city budget hotel views.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-sky-100 text-sky-700 mt-0.5 border border-sky-200">
                  <Hotel className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Property Level Permission Scoping</h4>
                  <p className="text-xs text-slate-600">Keep sensitive financial audits restricted to authorized property general managers.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Capability Toggle Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xl backdrop-blur-2xl">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-md shadow-sky-500/20">
                    <Hotel className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg font-heading">Beachside Resort</h3>
                    <p className="text-xs text-slate-500">Property Configuration & Operational Toggles</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-sky-100 text-sky-800 px-3 py-1 rounded-full font-semibold uppercase border border-sky-200">
                  Interactive Preview
                </span>
              </div>

              {/* Toggles Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featureList.map((item) => {
                  const isEnabled = capabilities[item.key];
                  return (
                    <div
                      key={item.key}
                      onClick={() => toggleCapability(item.key)}
                      className={`p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                        isEnabled
                          ? 'bg-sky-50/60 border-sky-300 shadow-xs'
                          : 'bg-slate-50 border-slate-200/60 opacity-60 hover:opacity-85'
                      }`}
                    >
                      <div className="pr-3">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-xs font-bold ${isEnabled ? 'text-slate-900' : 'text-slate-500'}`}>
                            {item.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{item.desc}</p>
                      </div>

                      {/* Switch Pill Button */}
                      <button
                        type="button"
                        className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 flex-shrink-0 ${
                          isEnabled ? 'bg-sky-600 justify-end' : 'bg-slate-300 justify-start'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow-md inline-block" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Note */}
              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span>Changes apply instantly to property staff dashboards.</span>
                <span className="font-bold text-sky-700 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> All Rights Synced
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}


