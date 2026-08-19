import React, { useState, useEffect } from 'react';
import { 
  Tv, Cpu, ChefHat, CheckCircle2, Flame, 
  Clock, User, Utensils, Sparkles, ChevronRight
} from 'lucide-react';

export default function KitchenOrderFlow() {
  const [activeStep, setActiveStep] = useState(2); // Step 3: Kitchen Display active by default
  const [liveETA, setLiveETA] = useState(12);

  // Live simulation timer (changes status & countdown dynamically)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const etaTimer = setInterval(() => {
      setLiveETA((prev) => (prev > 1 ? prev - 1 : 12));
    }, 4000);
    return () => clearInterval(etaTimer);
  }, []);

  const flowSteps = [
    {
      id: 'guest-tv',
      stepNum: '1',
      title: 'Guest TV Order',
      desc: 'Guest selects Paneer Tikka via Room TV',
      icon: Tv,
      statusChip: 'Order Submitted',
      chipColor: 'bg-sky-50 text-sky-800 border-sky-200',
    },
    {
      id: 'pms-router',
      stepNum: '2',
      title: 'PMS Order Router',
      desc: 'Auto-posts folio & dispatches ticket',
      icon: Cpu,
      statusChip: 'Routed to KDS',
      chipColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    },
    {
      id: 'kitchen-kds',
      stepNum: '3',
      title: 'Kitchen Display',
      desc: 'Chefs prepare with active timer',
      icon: ChefHat,
      statusChip: 'Preparing...',
      chipColor: 'bg-amber-50 text-amber-900 border-amber-300 font-bold',
    },
    {
      id: 'room-delivery',
      stepNum: '4',
      title: 'Room Delivery',
      desc: 'Runner delivers & confirms on app',
      icon: CheckCircle2,
      statusChip: 'Delivered ✓',
      chipColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
  ];

  const timelineMilestones = [
    { label: 'Order Received', done: true },
    { label: 'Kitchen Accepted', done: true },
    { label: 'Cooking (Active)', current: true },
    { label: 'Runner Assigned', done: false },
    { label: 'Delivered', done: false },
  ];

  return (
    <section className="py-24 md:py-28 bg-white relative border-b border-slate-200/80 overflow-hidden">
      
      {/* Background Very Light Ambient Glow & Subtle SVG Grid Lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[500px] bg-sky-400/5 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 backdrop-blur-md border border-sky-200/90 text-sky-800 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <ChefHat className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>KITCHEN & IN-ROOM DINING</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4 font-heading">
            From Guest Order to Kitchen to Room.{' '}
            <span className="gradient-text-sky block mt-1">Direct Operational Stream.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Every food order instantly flows from Guest TV → PMS Router → Kitchen KDS → Room Delivery.
          </p>
        </div>

        {/* 4-STEP LIVE WORKFLOW CANVAS (Curved SVG lines + Animated particles) */}
        <div className="bg-slate-50/70 rounded-[20px] p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] mb-14 relative backdrop-blur-2xl">
          
          {/* Header Status Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-200/80 gap-3">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-600 font-mono">
                LIVE DINING FULFILLMENT STREAM
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-sky-800 bg-sky-100 px-3 py-1 rounded-full border border-sky-200/80">
                Ticket #KDS-409 Active
              </span>
            </div>
          </div>

          {/* SVG Connection Canvas & 4-Step Cards */}
          <div className="relative">
            
            {/* Curved SVG Connection Line Overlay (Desktop) with continuous light beam particles */}
            <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[12px] pointer-events-none z-0">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 10" preserveAspectRatio="none" fill="none">
                {/* Curved Connection Path */}
                <path
                  d="M 0 5 Q 25 0 50 5 T 100 5"
                  stroke="#E2E8F0"
                  strokeWidth="1.8"
                  fill="none"
                />
                <path
                  d="M 0 5 Q 25 10 50 5 T 100 5"
                  stroke="#0284C7"
                  strokeWidth="1.2"
                  strokeOpacity="0.3"
                  strokeDasharray="3 3"
                  fill="none"
                />
                
                {/* Continuous Animated Particle traveling Left -> Right */}
                <circle r="2.4" fill="#0284C7" className="drop-shadow-[0_0_8px_rgba(2,132,199,0.9)]">
                  <animateMotion
                    path="M 0 5 Q 25 0 50 5 T 100 5"
                    dur="2.5s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* 4 Step Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10 mb-8">
              {flowSteps.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = activeStep === idx;

                return (
                  <div
                    key={step.id}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-[16px] p-5 border cursor-pointer relative transition-colors transition-shadow transition-opacity duration-200 ease-out select-none flex flex-col justify-between min-h-[185px] ${
                      isActive
                        ? 'bg-white border-sky-500 shadow-[0_0_24px_rgba(2,132,199,0.18)] ring-1 ring-sky-300/60 z-20'
                        : 'bg-white/80 border-slate-200/90 hover:border-sky-400 hover:shadow-lg hover:shadow-sky-500/10 z-10'
                    }`}
                  >
                    {/* Accent Bar on Active Step */}
                    {isActive && (
                      <div className="absolute top-0 left-0 right-0 h-1 bg-sky-500 rounded-t-[16px]" />
                    )}

                    <div>
                      <div className="flex items-center justify-between w-full mb-3">
                        {/* Circular Step Badge */}
                        <span 
                          className={`w-6 h-6 rounded-full font-bold font-mono text-[11px] flex items-center justify-center transition-colors duration-200 ${
                            isActive
                              ? 'bg-sky-600 text-white shadow-2xs'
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

                      {/* Card Title */}
                      <h4 className={`text-base block font-heading mb-1 transition-colors duration-200 ${
                        isActive ? 'font-black text-slate-900' : 'font-extrabold text-slate-800'
                      }`}>
                        {step.title}
                      </h4>

                      {/* Small Description */}
                      <p className="text-xs text-slate-500 leading-relaxed font-normal mb-3">
                        {step.desc}
                      </p>
                    </div>

                    {/* Status Chip */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full border ${step.chipColor} flex items-center gap-1`}>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />}
                        <span>{step.statusChip}</span>
                      </span>

                      {isActive && (
                        <span className="text-[10px] font-extrabold text-sky-600 uppercase font-mono tracking-wide">
                          ACTIVE
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* BOTTOM TIMELINE PROGRESS BAR */}
          <div className="pt-6 border-t border-slate-200/80">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider font-mono">
                Order Execution Progress
              </span>
              <span className="text-[11px] font-bold text-emerald-600 font-mono">
                ETA: ~{liveETA} mins
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center">
              {timelineMilestones.map((m, idx) => (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl border transition-colors duration-200 flex items-center justify-center gap-1.5 text-xs font-bold font-mono ${
                    m.current
                      ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                      : m.done
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-100 text-slate-500 border-slate-200/60 font-medium'
                  }`}
                >
                  <span>{m.label}</span>
                  {m.done && <span>✓</span>}
                  {m.current && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* LIVE INFO PANEL & KDS DETAILS (FLOATING STATUS PANEL) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Floating Status & Order Ticket Panel */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] relative backdrop-blur-2xl">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-slate-900 font-heading">Ticket #KDS-409</h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200 font-mono">
                      Room 502
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">Guest: Aarav Mehta — Placed via In-Room Smart TV</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] font-bold text-emerald-800 font-mono">PREPARING</span>
                  </div>
                </div>
              </div>

              {/* Order Items List */}
              <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-200/80 mb-6 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between text-sm pb-2 border-b border-slate-200/60">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center border border-sky-200 font-mono">1x</span>
                    <span className="font-extrabold text-slate-900 font-heading">Paneer Tikka Special</span>
                  </div>
                  <span className="font-mono text-slate-800 font-bold">₹340</span>
                </div>

                <div className="flex items-center justify-between text-sm pb-2 border-b border-slate-200/60">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center border border-sky-200 font-mono">1x</span>
                    <span className="font-extrabold text-slate-900 font-heading">Hyderabadi Veg Biryani</span>
                  </div>
                  <span className="font-mono text-slate-800 font-bold">₹280</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center border border-sky-200 font-mono">2x</span>
                    <span className="font-extrabold text-slate-900 font-heading">Fresh Lime Soda (Sweet)</span>
                  </div>
                  <span className="font-mono text-slate-800 font-bold">₹160</span>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Room Charge Auto-Post:</span>
                  <span className="font-black text-slate-900 font-mono text-sm">Total ₹780</span>
                </div>
              </div>

              {/* Floating Dispatch Staff Info Strip */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-100 text-sky-700">
                    <ChefHat className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Head Chef</span>
                    <span className="font-bold text-slate-900">Chef Amit K.</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Runner Assigned</span>
                    <span className="font-bold text-slate-900">Rohan M.</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* KDS System Features Description */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight leading-snug">
              Eliminate Order Delays & Handwritten Tickets.
            </h3>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              When a guest orders from their in-room TV or web app, the order appears instantly on the kitchen display screen with dietary notes and room charges pre-verified.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-300 transition-colors duration-200">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 flex-shrink-0">
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">Kitchen Display System (KDS)</h4>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mt-0.5">Big-screen order queue for head chefs with prep timers and audio alerts.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-300 transition-colors duration-200">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">Direct Folio Auto-Posting</h4>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mt-0.5">Food charges automatically post to the guest's open room folio upon delivery.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
