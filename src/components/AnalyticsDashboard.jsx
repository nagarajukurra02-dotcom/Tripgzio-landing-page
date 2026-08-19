import React, { useState } from 'react';
import { BarChart3, TrendingUp, Tv, DollarSign, BedDouble, Clock, Sparkles } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'tvusage', label: 'TV Usage', icon: Tv },
    { id: 'revenue', label: 'Revenue & ADR', icon: DollarSign },
    { id: 'occupancy', label: 'Occupancy Trend', icon: BedDouble },
    { id: 'sla', label: 'Operations & SLA', icon: Clock },
  ];

  return (
    <section id="analytics" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <BarChart3 className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>CONNECTED ANALYTICS & INSIGHTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Turn Daily Operations.{' '}
            <span className="gradient-text-sky block mt-1">Into Clear Insights.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Understand property performance, guest activity, TV usage and staff operational SLA trends from one connected dashboard.
          </p>
        </div>

        {/* Analytics Frame */}
        <div className="bg-slate-50/70 text-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl backdrop-blur-2xl">
          
          {/* Header & Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-md'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200 uppercase">
              ANALYTICS MATRIX
            </span>
          </div>

          {/* Chart & KPI Views */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* KPI 1 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-sky-300 transition-all">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Monthly RevPAR</span>
              <span className="text-3xl font-extrabold text-slate-900 font-heading">₹4,620</span>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-sky-600 to-cyan-500 w-[78%]" />
              </div>
              <span className="text-[11px] text-emerald-700 block mt-2 font-semibold">+12% vs last month</span>
            </div>

            {/* KPI 2 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-sky-300 transition-all">
              <span className="text-xs font-semibold text-slate-500 block mb-1">TV Engagement Rate</span>
              <span className="text-3xl font-extrabold text-sky-700 font-heading">84.2%</span>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 w-[84%]" />
              </div>
              <span className="text-[11px] text-slate-600 block mt-2">Avg 3.2 hrs guest watch time</span>
            </div>

            {/* KPI 3 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-sky-300 transition-all">
              <span className="text-xs font-semibold text-slate-500 block mb-1">Service SLA Resolution</span>
              <span className="text-3xl font-extrabold text-emerald-700 font-heading">07.8 min</span>
              <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-[92%]" />
              </div>
              <span className="text-[11px] text-emerald-700 block mt-2 font-semibold">96% within 15 min SLA</span>
            </div>

          </div>

          {/* Visual Bar Chart Graphic */}
          <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">
              7-Day Operational Performance Breakdown
            </h4>

            <div className="flex items-end justify-between gap-2 h-40 pt-4">
              {[
                { day: 'Mon', val: '65%', h: 'h-[65%]' },
                { day: 'Tue', val: '72%', h: 'h-[72%]' },
                { day: 'Wed', val: '78%', h: 'h-[78%]' },
                { day: 'Thu', val: '84%', h: 'h-[84%]' },
                { day: 'Fri', val: '92%', h: 'h-[92%]' },
                { day: 'Sat', val: '96%', h: 'h-[96%]' },
                { day: 'Sun', val: '88%', h: 'h-[88%]' },
              ].map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <span className="text-[10px] text-sky-700 font-mono opacity-0 group-hover:opacity-100 transition-opacity font-bold">{bar.val}</span>
                  <div className="w-full bg-slate-100 rounded-t-xl overflow-hidden flex items-end h-full">
                    <div className={`w-full bg-gradient-to-t from-sky-600 to-sky-400 ${bar.h} group-hover:from-sky-500 group-hover:to-sky-300 transition-all rounded-t-xl`} />
                  </div>
                  <span className="text-xs text-slate-600 font-semibold">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

