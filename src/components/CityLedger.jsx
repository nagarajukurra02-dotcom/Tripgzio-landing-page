import React, { useState, useEffect } from 'react';
import { 
  Building, DollarSign, FileText, CheckCircle2, AlertTriangle, 
  AlertOctagon, Clock, ShieldCheck, TrendingUp, TrendingDown,
  Building2, ChevronRight, BarChart2, PieChart, ArrowUpRight
} from 'lucide-react';

export default function CityLedger() {
  const [counts, setCounts] = useState({
    current: 0,
    d30: 0,
    d60: 0,
    d90: 0
  });

  // Animated count-up on mount (600ms ease-out)
  useEffect(() => {
    const duration = 600;
    const steps = 20;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setCounts({
        current: Math.round(125000 * easeProgress),
        d30: Math.round(42000 * easeProgress),
        d60: Math.round(18500 * easeProgress),
        d90: Math.round(7200 * easeProgress),
      });

      if (step >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const agingCards = [
    {
      title: 'Current (0–30 Days)',
      amount: `₹${counts.current.toLocaleString()}`,
      trend: '+8.4%',
      isPositive: true,
      badge: 'Good',
      icon: CheckCircle2,
      badgeColor: 'text-emerald-700 bg-emerald-100/80 border-emerald-200',
      cardTheme: 'bg-white border-slate-200/90 hover:border-emerald-400 hover:shadow-lg',
      sparklineColor: '#10B981',
      sparklinePath: 'M0,15 Q10,12 20,18 T40,8 T60,4',
    },
    {
      title: '31–60 Days',
      amount: `₹${counts.d30.toLocaleString()}`,
      trend: '-2.1%',
      isPositive: false,
      badge: 'Normal',
      icon: Clock,
      badgeColor: 'text-sky-700 bg-sky-100/80 border-sky-200',
      cardTheme: 'bg-white border-slate-200/90 hover:border-sky-400 hover:shadow-lg',
      sparklineColor: '#0284C7',
      sparklinePath: 'M0,8 Q15,18 30,10 T60,12',
    },
    {
      title: '61–90 Days',
      amount: `₹${counts.d60.toLocaleString()}`,
      trend: '+4.2%',
      isPositive: true,
      badge: 'Attention',
      icon: AlertTriangle,
      badgeColor: 'text-amber-700 bg-amber-100/80 border-amber-200',
      cardTheme: 'bg-white border-slate-200/90 hover:border-amber-400 hover:shadow-lg',
      sparklineColor: '#D97706',
      sparklinePath: 'M0,18 Q15,6 30,14 T60,5',
    },
    {
      title: '90+ Days',
      amount: `₹${counts.d90.toLocaleString()}`,
      trend: '-12.5%',
      isPositive: false,
      badge: 'Action Required',
      icon: AlertOctagon,
      badgeColor: 'text-rose-700 bg-rose-100/80 border-rose-200',
      cardTheme: 'bg-white border-slate-200/90 hover:border-rose-400 hover:shadow-lg',
      sparklineColor: '#F43F5E',
      sparklinePath: 'M0,6 Q15,16 30,10 T60,20',
    },
  ];

  const corporateAccounts = [
    {
      name: 'Infosys Technologies Ltd',
      gst: '29AAACI1681G1ZM',
      limit: '₹2,00,000',
      outstanding: '₹45,000',
      utilization: 22.5,
      invoices: '3 Open',
      status: 'Healthy',
      dueDate: '14 Aug 2026',
      riskLevel: 'Low Risk',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      barColor: 'bg-emerald-500',
    },
    {
      name: 'MakeMyTrip Corporate',
      gst: '07AABCM8892D1Z5',
      limit: '₹1,50,000',
      outstanding: '₹32,000',
      utilization: 21.3,
      invoices: '2 Open',
      status: 'Healthy',
      dueDate: '18 Aug 2026',
      riskLevel: 'Low Risk',
      statusColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      barColor: 'bg-emerald-500',
    },
    {
      name: 'Deloitte Consulting India',
      gst: '27AAACD2291E1Z8',
      limit: '₹1,00,000',
      outstanding: '₹18,500',
      utilization: 72.0,
      invoices: '4 Open',
      status: 'Due Soon',
      dueDate: '02 Aug 2026',
      riskLevel: 'Attention',
      statusColor: 'text-amber-700 bg-amber-50 border-amber-200',
      barColor: 'bg-amber-500',
    },
    {
      name: 'TCS Global Enterprise',
      gst: '29AAACT9920F1Z2',
      limit: '₹3,00,000',
      outstanding: '₹7,200',
      utilization: 91.5,
      invoices: '2 Open',
      status: 'Overdue',
      dueDate: 'OVERDUE (90D+)',
      riskLevel: 'Critical',
      statusColor: 'text-rose-700 bg-rose-50 border-rose-200',
      barColor: 'bg-rose-500',
    },
  ];

  return (
    <section className="py-24 md:py-28 bg-white border-b border-slate-200/80 relative overflow-hidden">
      
      {/* Background Soft Ambient Blue Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[500px] bg-sky-400/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 backdrop-blur-md border border-sky-200/90 text-sky-800 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <Building className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>CITY LEDGER & CORPORATE CREDIT</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4 font-heading">
            Corporate Billing & City Ledger.{' '}
            <span className="gradient-text-sky block mt-1">Real-Time Credit Intelligence.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Manage corporate companies, travel-agent accounts and group credit lines while keeping outstanding balances, invoice aging and payments visible.
          </p>
        </div>

        {/* FINANCIAL DASHBOARD CANVAS */}
        <div className="bg-slate-50/70 rounded-[20px] p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] mb-14 relative backdrop-blur-2xl">
          
          {/* Header Status Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-200/80 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 shadow-2xs">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 font-heading">Corporate City Ledger Aging Summary</h3>
                <p className="text-xs text-slate-500 font-medium">Live credit portfolio overview across companies & travel agents</p>
              </div>
            </div>

            {/* LIVE FINANCE STATUS BADGE */}
            <div className="flex items-center gap-2 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/25">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-extrabold tracking-widest text-emerald-700 font-mono uppercase">
                FINANCE DATA LIVE — Updated 30s ago
              </span>
            </div>
          </div>

          {/* AGING SUMMARY CARDS (4 Cards with sparklines, status chip, animated count-up) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {agingCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-[16px] border transition-colors transition-shadow duration-200 ease-out select-none flex flex-col justify-between min-h-[155px] shadow-[0_12px_40px_rgba(15,23,42,0.06)] ${card.cardTheme}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-extrabold uppercase text-slate-600 font-mono tracking-wider">
                      {card.title}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border font-mono ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  <div>
                    {/* Large Animated Amount */}
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-heading block tracking-tight mb-2">
                      {card.amount}
                    </span>

                    {/* Sparkline SVG + Trend Percentage */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1 text-[11px] font-mono font-bold">
                        {card.isPositive ? (
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <TrendingDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                        <span className={card.isPositive ? 'text-emerald-700' : 'text-slate-500'}>
                          {card.trend}
                        </span>
                      </div>

                      {/* Mini Sparkline Chart SVG */}
                      <div className="w-16 h-5">
                        <svg className="w-full h-full" viewBox="0 0 60 20" fill="none">
                          <path
                            d={card.sparklinePath}
                            stroke={card.sparklineColor}
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* AGING TIMELINE BAR */}
          <div className="mb-10 p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between mb-2 text-xs font-bold text-slate-600 font-mono uppercase tracking-wider">
              <span>Aging Portfolio Timeline</span>
              <span>Total Outstanding: ₹1,92,700</span>
            </div>

            <div className="relative w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
              <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: '65%' }} title="Current: 65%" />
              <div className="h-full bg-sky-500 transition-all duration-500" style={{ width: '22%' }} title="31-60D: 22%" />
              <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: '9.5%' }} title="61-90D: 9.5%" />
              <div className="h-full bg-rose-500 transition-all duration-500" style={{ width: '3.5%' }} title="90D+: 3.5%" />
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-600 mt-2">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Current (65%)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-500" /> 31–60D (22%)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> 61–90D (9.5%)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> 90D+ (3.5%)</span>
            </div>
          </div>

          {/* ENTERPRISE CORPORATE ACCOUNTS LIST */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                Active Corporate Accounts & Credit Lines
              </h4>
              <span className="text-xs font-bold text-sky-700 font-mono">4 Accounts Monitored</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {corporateAccounts.map((account, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-[16px] border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.06)] hover:border-sky-400 hover:shadow-lg transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200/80">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-extrabold text-slate-900 font-heading text-sm sm:text-base leading-tight">
                          {account.name}
                        </h5>
                        <span className="text-[11px] text-slate-500 font-mono">GST: {account.gst}</span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border font-mono ${account.statusColor}`}>
                      {account.status}
                    </span>
                  </div>

                  {/* Credit Breakdown Grid */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/60 text-xs mb-3 font-mono">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-sans">Credit Limit</span>
                      <span className="font-extrabold text-slate-900">{account.limit}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-sans">Outstanding</span>
                      <span className="font-extrabold text-slate-900">{account.outstanding}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-sans">Due Date</span>
                      <span className="font-extrabold text-slate-900">{account.dueDate}</span>
                    </div>
                  </div>

                  {/* ACCOUNT HEALTH / CREDIT UTILIZATION BAR */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1">
                      <span className="text-slate-500 font-sans">Credit Utilization</span>
                      <span className="text-slate-900">{account.utilization}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${account.barColor} rounded-full transition-all duration-500`}
                        style={{ width: `${account.utilization}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM INSIGHTS PANEL & MINI DISTRIBUTION CHART */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-200/80">
            
            {/* Left 8 Cols: Key Financial Performance Metrics */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Top Outstanding</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">Infosys Tech</span>
                <span className="text-xs font-mono font-bold text-sky-700">₹45,000</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Max Utilization</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">TCS Global</span>
                <span className="text-xs font-mono font-bold text-rose-600">91.5%</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Collected Today</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">₹85,000</span>
                <span className="text-xs font-mono font-bold text-emerald-600">✓ Settled</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Invoices Due Today</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">2 Invoices</span>
                <span className="text-xs font-mono font-bold text-amber-600">₹12,400</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Avg Collection</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">18.4 Days</span>
                <span className="text-xs font-mono font-bold text-sky-600">Fast Cycle</span>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Recovery Rate</span>
                <span className="font-extrabold text-slate-900 text-sm font-heading block">98.2%</span>
                <span className="text-xs font-mono font-bold text-emerald-600">Enterprise SLA</span>
              </div>
            </div>

            {/* Right 4 Cols: Mini Distribution Donut Visualizer */}
            <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-4">
              <div className="w-20 h-20 relative flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path stroke="#E2E8F0" strokeWidth="4" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path stroke="#10B981" strokeWidth="4" strokeDasharray="65, 100" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="absolute text-[11px] font-extrabold font-mono text-slate-900">65%</span>
              </div>

              <div>
                <span className="text-xs font-extrabold text-slate-900 font-heading block mb-1">Outstanding Distribution</span>
                <span className="text-[11px] text-slate-500 font-normal block leading-tight">65% of balances are in current 0-30 day window.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
