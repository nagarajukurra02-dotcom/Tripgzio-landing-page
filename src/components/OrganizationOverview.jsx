import React, { useState } from 'react';
import { 
  Building, Hotel, TrendingUp, Users, ShieldCheck, 
  BarChart2, FileText, Bell, Settings, HelpCircle, ChevronRight
} from 'lucide-react';

export default function OrganizationOverview() {
  const [selectedProperty, setSelectedProperty] = useState('all');

  const properties = [
    { id: 'grand', name: 'Grand City Hotel', rooms: 150, occupancy: '84%', revenue: '₹3.2L', devices: '98%', status: 'Active' },
    { id: 'beach', name: 'Beachside Resort', rooms: 90, occupancy: '76%', revenue: '₹2.1L', devices: '95%', status: 'Active' },
    { id: 'urban', name: 'Urban Stay Suites', rooms: 60, occupancy: '80%', revenue: '₹1.4L', devices: '100%', status: 'Active' },
  ];

  const orgCapabilities = [
    { name: 'Multi-property visibility', icon: Building },
    { name: 'User & role management', icon: Users },
    { name: 'Portfolio analytics', icon: BarChart2 },
    { name: 'Property feature controls', icon: Settings },
    { name: 'Automated daily reports', icon: FileText },
    { name: 'Global announcements', icon: Bell },
    { name: 'Full audit logs', icon: ShieldCheck },
    { name: 'Priority customer support', icon: HelpCircle },
  ];

  return (
    <section className="py-24 md:py-28 bg-white border-y border-slate-200/80 relative overflow-hidden">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-sky-400/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Building className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>PORTFOLIO & GROUP MANAGEMENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Your Entire Hotel Portfolio.{' '}
            <span className="gradient-text-sky block mt-1">One Clear View.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Monitor properties, rooms, guests, revenue, occupancy and connected operations from one centralized group view.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="bg-slate-50/70 rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden mb-12 backdrop-blur-2xl">
          
          {/* Dashboard Header Bar */}
          <div className="bg-slate-900 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-400/30">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-heading">Apex Hospitality Group HQ</h3>
                <p className="text-xs text-slate-400">Organization ID: #ORG-APEX-99</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 uppercase">
                PORTFOLIO MATRIX
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                3 Properties Online
              </span>
            </div>
          </div>

          {/* Portfolio Metrics Overview Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 p-6 bg-white border-b border-slate-200/80 text-center">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Properties</span>
              <span className="text-xl font-extrabold text-slate-900 font-heading">3</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Total Rooms</span>
              <span className="text-xl font-extrabold text-slate-900 font-heading">300</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Active Guests</span>
              <span className="text-xl font-extrabold text-slate-900 font-heading">248</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Today Revenue</span>
              <span className="text-xl font-extrabold text-emerald-600 font-heading">₹6.7L</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Avg Occupancy</span>
              <span className="text-xl font-extrabold text-sky-600 font-heading">80%</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Device Health</span>
              <span className="text-xl font-extrabold text-emerald-600 font-heading">97.6%</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">Pending Orders</span>
              <span className="text-xl font-extrabold text-amber-600 font-heading">14</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="block text-[11px] font-semibold text-slate-500 uppercase">CSAT Feedback</span>
              <span className="text-xl font-extrabold text-sky-600 font-heading">4.8 / 5</span>
            </div>
          </div>

          {/* Properties Cards List */}
          <div className="p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 font-mono">
              Managed Properties Breakdown
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {properties.map((prop) => (
                <div
                  key={prop.id}
                  onClick={() => setSelectedProperty(prop.id)}
                  className={`p-5 rounded-2xl border transition-colors transition-shadow duration-200 ease-out cursor-pointer group select-none ${
                    selectedProperty === prop.id
                      ? 'bg-white border-sky-400 shadow-lg shadow-sky-500/10 ring-2 ring-sky-200'
                      : 'bg-white/80 border-slate-200/90 hover:border-sky-400 hover:shadow-lg hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Hotel className="w-5 h-5 text-sky-600" />
                      <h5 className="font-bold text-slate-900 font-heading">{prop.name}</h5>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {prop.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200/60">
                      <span className="text-slate-500 block">Rooms & Occ</span>
                      <span className="font-bold text-slate-900">{prop.rooms} Rooms ({prop.occupancy})</span>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-lg border border-slate-200/60">
                      <span className="text-slate-500 block">Today Revenue</span>
                      <span className="font-bold text-slate-900">{prop.revenue}</span>
                    </div>
                  </div>

                  {/* Simulated Mini Trend Sparkline */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                      <TrendingUp className="w-3.5 h-3.5" /> +5.2% vs last week
                    </span>
                    <span className="text-sky-600 font-bold text-[11px] flex items-center">
                      Details 
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-[3px] transition-transform duration-200 ease-out" />
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Feature Capabilities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {orgCapabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-3 hover:border-sky-300 hover:shadow-md transition-colors transition-shadow duration-200 ease-out">
                <div className="p-2 rounded-lg bg-sky-50 text-sky-600">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">{cap.name}</span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
