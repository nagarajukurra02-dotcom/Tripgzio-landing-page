import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck, BedDouble, KeyRound, MonitorSmartphone, Receipt, DoorOpen,
  UserCheck, ShieldCheck, CheckCircle2, RefreshCcw, Calendar, DollarSign,
  FileCheck, Moon, CalendarClock, PlaneLanding, PlaneTakeoff, Users, CalendarPlus
} from 'lucide-react';

export default function FrontDeskJourney() {
  const [activeTab, setActiveTab] = useState('reservations');
  const [activeStepIndex, setActiveStepIndex] = useState(2); // Step 3: Check-in active by default
  const [auditStep, setAuditStep] = useState(0);

  // Night audit loop
  useEffect(() => {
    const timer = setInterval(() => {
      setAuditStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const guestJourneySteps = [
    { 
      id: 'reservation',
      stepNum: '1',
      label: 'Reservation',
      desc: 'Direct / OTA sync',
      icon: CalendarCheck,
    },
    { 
      id: 'assignment',
      stepNum: '2',
      label: 'Room Assignment',
      desc: 'Auto / manual assign',
      icon: BedDouble,
    },
    { 
      id: 'checkin',
      stepNum: '3',
      label: 'Check-in',
      desc: 'Fast digital front desk',
      icon: KeyRound,
    },
    { 
      id: 'instay',
      stepNum: '4',
      label: 'In-Stay',
      desc: 'TV & Concierge services',
      icon: MonitorSmartphone,
    },
    { 
      id: 'billing',
      stepNum: '5',
      label: 'Billing & Folio',
      desc: 'Split / corporate ledger',
      icon: Receipt,
    },
    { 
      id: 'checkout',
      stepNum: '6',
      label: 'Checkout',
      desc: 'Express EOD settlement',
      icon: DoorOpen,
    },
  ];

  const kpiCards = [
    {
      label: 'Awaiting Check-in',
      value: '14',
      context: '+3 arriving in next hour',
      icon: CalendarClock,
      theme: 'text-sky-600 bg-sky-50/50 border-sky-200/90 hover:border-sky-400 hover:bg-sky-50/80 icon-bg:bg-sky-100 icon-active:bg-sky-600',
      badgeColor: 'text-sky-700 bg-sky-100/70 border-sky-200',
    },
    {
      label: 'Arriving Today',
      value: '22',
      context: '18 rooms ready for check-in',
      icon: PlaneLanding,
      theme: 'text-emerald-600 bg-emerald-50/50 border-emerald-200/90 hover:border-emerald-400 hover:bg-emerald-50/80 icon-bg:bg-emerald-100 icon-active:bg-emerald-600',
      badgeColor: 'text-emerald-700 bg-emerald-100/70 border-emerald-200',
    },
    {
      label: 'Departing Today',
      value: '18',
      context: 'Checkout before 11:00 AM',
      icon: PlaneTakeoff,
      theme: 'text-amber-600 bg-amber-50/50 border-amber-200/90 hover:border-amber-400 hover:bg-amber-50/80 icon-bg:bg-amber-100 icon-active:bg-amber-600',
      badgeColor: 'text-amber-700 bg-amber-100/70 border-amber-200',
    },
    {
      label: 'In-House Guests',
      value: '126',
      context: '98 rooms currently occupied',
      icon: Users,
      theme: 'text-purple-600 bg-purple-50/50 border-purple-200/90 hover:border-purple-400 hover:bg-purple-50/80 icon-bg:bg-purple-100 icon-active:bg-purple-600',
      badgeColor: 'text-purple-700 bg-purple-100/70 border-purple-200',
    },
    {
      label: 'New Bookings',
      value: '9',
      context: '+4 direct web reservations',
      icon: CalendarPlus,
      theme: 'text-pink-600 bg-pink-50/50 border-pink-200/90 hover:border-pink-400 hover:bg-pink-50/80 icon-bg:bg-pink-100 icon-active:bg-pink-600',
      badgeColor: 'text-pink-700 bg-pink-100/70 border-pink-200',
    },
  ];

  const nightAuditSteps = [
    { step: '01', title: 'Close Bookings', desc: 'Lock incoming reservations for audit period' },
    { step: '02', title: 'Post Charges', desc: 'Auto-post room tariffs, taxes & incidentals' },
    { step: '03', title: 'Reconcile', desc: 'Balance cash, cards & city ledger accounts' },
    { step: '04', title: 'Finalize KPIs', desc: 'Generate RevPAR, ADR & Occupancy EOD report' },
  ];

  return (
    <section className="py-24 md:py-28 bg-[#F8FAFC] border-b border-slate-200/80 relative overflow-hidden">
      
      {/* Subtle Blue Radial Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[500px] bg-sky-400/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
          
          {/* Glass Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 backdrop-blur-md border border-sky-200/90 text-sky-800 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <UserCheck className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>FRONT DESK WORKFLOW</span>
          </div>
          
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4 font-heading">
            From Reservation to Checkout.{' '}
            <span className="gradient-text-sky block sm:inline mt-1">Keep Every Stay Connected.</span>
          </h2>
          
          {/* Paragraph (600px width) */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Empower front desk agents to manage guest arrivals, room assignments, dynamic rate plans, folios, and EOD night audits effortlessly.
          </p>
        </div>

        {/* WORKFLOW CONTAINER */}
        <div className="bg-white rounded-[20px] p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] mb-14 relative backdrop-blur-2xl">
          
          {/* CONNECTED LABEL (Stripe Dashboard Style) */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-600 font-mono">
              CONNECTED FRONT DESK WORKFLOW
            </span>
          </div>
          
          {/* Responsive Journey Container */}
          <div className="relative">
            
            {/* WORKFLOW LINE: Subtle horizontal connection line with 2.5s infinite glowing blue dot */}
            <div className="hidden lg:block absolute top-[54px] left-[6%] right-[6%] h-[2px] pointer-events-none z-0">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 2" preserveAspectRatio="none" fill="none">
                <line x1="0" y1="1" x2="100" y2="1" stroke="#E2E8F0" strokeWidth="1.5" />
                <circle r="2.2" fill="#0284C7" className="drop-shadow-[0_0_8px_rgba(2,132,199,0.9)]">
                  <animate
                    attributeName="cx"
                    values="0; 100"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* WORKFLOW CARDS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
              {guestJourneySteps.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = activeStepIndex === idx;
                const isCompleted = idx < activeStepIndex;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`rounded-[16px] p-4 sm:p-5 border cursor-pointer relative transition-colors transition-shadow transition-opacity duration-200 ease-out select-none flex flex-col items-start justify-between min-h-[175px] ${
                      isActive
                        ? 'bg-[#F0F7FF] border-sky-500 shadow-[0_0_20px_rgba(2,132,199,0.15)] ring-1 ring-sky-300/60 z-20'
                        : 'bg-white border-slate-200/90 hover:border-sky-400 hover:shadow-lg hover:shadow-sky-500/10 z-10'
                    }`}
                  >
                    {/* Top Accent Line on Active Card */}
                    {isActive && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-sky-500 rounded-t-[16px]" />
                    )}

                    <div className="flex items-center justify-between w-full mb-3">
                      {/* Step Number Badge */}
                      <span 
                        className={`w-6 h-6 rounded-full font-bold font-mono text-[11px] flex items-center justify-center transition-colors duration-200 ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-2xs'
                            : isCompleted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {step.stepNum}
                      </span>

                      {/* Icon */}
                      <div 
                        className={`p-2.5 rounded-xl transition-colors transition-shadow duration-200 ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-[0_0_12px_rgba(2,132,199,0.4)]'
                            : 'bg-slate-100 text-slate-700 group-hover:bg-sky-600 group-hover:text-white'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="w-full">
                      {/* Step Title */}
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm block font-heading transition-colors duration-200 ${
                          isActive ? 'font-black text-slate-900' : 'font-extrabold text-slate-800'
                        }`}>
                          {step.label}
                        </span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping flex-shrink-0" />
                        )}
                      </div>

                      {/* Workflow State Badge */}
                      <div className="mb-2">
                        {isCompleted ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span>Completed</span>
                            <span>✓</span>
                          </span>
                        ) : isActive ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-300">
                            <span>Active</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-medium font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500">
                            <span>Upcoming</span>
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <span className="text-[11px] text-slate-500 font-medium block leading-snug">
                        {step.desc}
                      </span>

                      {/* Tiny Progress Bar under active step */}
                      {isActive && (
                        <div className="w-full h-1 bg-sky-100 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-sky-500 rounded-full w-full animate-pulse" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* CORE FRONT DESK MODULES SHOWCASE DASHBOARD */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] overflow-hidden backdrop-blur-2xl">
          
          {/* HEADER: Gradient #0F172A to #16243D, Soft border, Hover tabs */}
          <div className="bg-gradient-to-r from-[#0F172A] via-[#111C33] to-[#16243D] px-6 py-4 sm:px-7 sm:py-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/90">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {[
                { id: 'reservations', label: 'Reservations', icon: Calendar },
                { id: 'rooms', label: 'Room Grid', icon: BedDouble },
                { id: 'rateplans', label: 'Rate Plans', icon: DollarSign },
                { id: 'folios', label: 'Folios & Billing', icon: FileCheck },
                { id: 'formc', label: 'Form C / FRRO', icon: ShieldCheck },
                { id: 'nightaudit', label: 'Night Audit', icon: Moon },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none ${
                      isActive
                        ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25 ring-1 ring-sky-400/40'
                        : 'text-slate-300 hover:text-white hover:bg-[#3B82F6]/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* LIVE FRONT DESK MATRIX Badge */}
            <div className="flex items-center gap-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-extrabold tracking-widest text-emerald-400 font-mono uppercase">
                LIVE FRONT DESK MATRIX
              </span>
            </div>
          </div>

          {/* Module Content Panel */}
          <div className="p-6 sm:p-8 lg:p-10 relative">
            
            {/* Background Subtle Blue Radial Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-sky-400/5 rounded-full blur-3xl pointer-events-none -z-10" />

            {/* 1. RESERVATIONS */}
            {activeTab === 'reservations' && (
              <div className="space-y-8 animate-in fade-in duration-300">
                
                {/* Section Title */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading tracking-tight mb-1.5">
                    Reservation Operations & Arrival Queue
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed max-w-[600px]">
                    Manage arrivals, departures, guest folios, and real-time room readiness in one central front desk matrix.
                  </p>
                </div>

                {/* KPI CARDS (Unique Color Identities, Large 46px numbers, box-shadow: 0 12px 40px rgba(15,23,42,.06), Useful context) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {kpiCards.map((kpi, idx) => {
                    const IconComp = kpi.icon;
                    return (
                      <div
                        key={idx}
                        className={`p-5 rounded-[16px] border transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none group flex flex-col justify-between min-h-[170px] shadow-[0_12px_40px_rgba(15,23,42,0.06)] ${kpi.theme}`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-extrabold uppercase font-mono tracking-wider text-slate-600 block">
                            {kpi.label}
                          </span>
                          <div className={`p-2.5 rounded-xl border transition-colors duration-200 ${kpi.badgeColor} group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600`}>
                            <IconComp className="w-4 h-4" />
                          </div>
                        </div>

                        <div>
                          {/* 46px Large Bold Number */}
                          <span className="text-3xl sm:text-[42px] font-black font-heading block leading-none mb-2 tracking-tight text-slate-900">
                            {kpi.value}
                          </span>

                          {/* Useful Context Description */}
                          <span className="text-[11px] font-medium text-slate-500 block leading-snug">
                            {kpi.context}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* 2. ROOM STATUS */}
            {activeTab === 'rooms' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading tracking-tight mb-1">Property Room Matrix</h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-normal max-w-[600px]">Real-time room occupancy, cleaning status, and maintenance flags</p>
                  </div>
                  <span className="text-xs text-slate-500 font-semibold font-mono bg-slate-100 px-3 py-1 rounded-full border border-slate-200">150 Total Rooms</span>
                </div>

                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/90 shadow-2xs">Vacant Ready (42)</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200/90 shadow-2xs">Occupied (117)</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/90 shadow-2xs">Dirty (12)</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200/90 shadow-2xs">Maintenance (3)</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/90 shadow-2xs">Out of Order (1)</span>
                </div>
              </div>
            )}

            {/* 3. RATE PLANS */}
            {activeTab === 'rateplans' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading tracking-tight mb-1">Dynamic Rate Calendar</h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal max-w-[600px]">Manage room pricing tiers across dates (Sample Pricing Matrix)</p>
                </div>

                <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-slate-900 text-sm font-heading">Standard Deluxe Room</span>
                    <span className="text-[10px] font-bold text-sky-800 bg-sky-100 border border-sky-200 px-2.5 py-0.5 rounded font-mono">SAMPLE DEMO RATES</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 shadow-2xs">
                      <span className="text-slate-500 block font-sans text-[11px] mb-0.5">Mon</span>
                      <span className="font-extrabold text-slate-900 text-base">₹3,200</span>
                    </div>
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 shadow-2xs">
                      <span className="text-slate-500 block font-sans text-[11px] mb-0.5">Tue</span>
                      <span className="font-extrabold text-slate-900 text-base">₹3,400</span>
                    </div>
                    <div className="p-3.5 bg-white rounded-xl border border-slate-200/70 shadow-2xs">
                      <span className="text-slate-500 block font-sans text-[11px] mb-0.5">Wed</span>
                      <span className="font-extrabold text-slate-900 text-base">₹3,600</span>
                    </div>
                    <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-300 shadow-2xs">
                      <span className="text-sky-800 block font-sans text-[11px] font-bold mb-0.5">Thu (Peak)</span>
                      <span className="font-extrabold text-sky-800 text-base">₹3,800</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. FOLIOS & BILLING */}
            {activeTab === 'folios' && (
              <div className="space-y-5 animate-in fade-in duration-300">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading tracking-tight mb-1">Guest Folios & Charge Settlement</h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal max-w-[600px]">Track room charges, dining invoices, tax breakdown, and open folios</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                  <div className="p-5 bg-slate-50/70 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <span className="text-slate-500 block font-mono text-[11px] mb-1">Open Folios</span>
                    <span className="text-2xl font-black text-slate-900 font-heading">117 Active</span>
                  </div>
                  <div className="p-5 bg-slate-50/70 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <span className="text-slate-500 block font-mono text-[11px] mb-1">Today Card Payments</span>
                    <span className="text-2xl font-black text-emerald-600 font-heading">₹1,85,000</span>
                  </div>
                  <div className="p-5 bg-slate-50/70 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <span className="text-slate-500 block font-mono text-[11px] mb-1">Pending In-Room Invoices</span>
                    <span className="text-2xl font-black text-sky-600 font-heading">₹55,000</span>
                  </div>
                </div>
              </div>
            )}

            {/* 5. FORM C / FRRO */}
            {activeTab === 'formc' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="p-6 bg-slate-50/70 rounded-2xl border border-sky-200 flex items-start gap-4 shadow-2xs">
                  <div className="p-3.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200 flex-shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-heading">Foreign Guest Compliance Support</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1 font-normal max-w-[600px]">
                      Support foreign-guest registration workflows with Form C record generation and submission tracking directly from front desk guest profiles.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. NIGHT AUDIT */}
            {activeTab === 'nightaudit' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-heading tracking-tight mb-1">Automated End-Of-Day Night Audit</h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-normal max-w-[600px]">4-step automated workflow closing daily operations and generating financial reports</p>
                  </div>
                  <span className="text-xs font-mono font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
                    Automated EOD Workflow
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {nightAuditSteps.map((item, idx) => {
                    const isCurrent = auditStep === idx;
                    const isCompleted = auditStep > idx;

                    return (
                      <div
                        key={idx}
                        className={`p-5 rounded-2xl border transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-sky-50/90 border-sky-400 shadow-md ring-1 ring-sky-300'
                            : isCompleted
                            ? 'bg-emerald-50/60 border-emerald-200'
                            : 'bg-slate-50 border-slate-200/60 opacity-60'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-extrabold text-sky-700 font-mono">{item.step}</span>
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : isCurrent ? (
                            <RefreshCcw className="w-4 h-4 text-sky-600 animate-spin" />
                          ) : null}
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm font-heading mb-1">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 font-normal">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
