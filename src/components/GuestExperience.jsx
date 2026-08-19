import React, { useState, useEffect } from 'react';
import { 
  UserCheck, Sparkles, Tv, ConciergeBell, Star, 
  History, Award, MessageSquare, HeartHandshake, CheckCircle2, ChevronRight
} from 'lucide-react';

export default function GuestExperience() {
  const [selectedTier, setSelectedTier] = useState('Gold');
  const [activeStep, setActiveStep] = useState(2); // Step 3 active by default

  // Automatic gentle step rotation for live operational workflow demo
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const vipTiers = ['Standard', 'Silver', 'Gold', 'Platinum', 'Diamond', 'VIP', 'VVIP'];

  const guestJourneyFlow = [
    { 
      id: 'checkin',
      stepNum: '1',
      title: 'Guest Check-in',
      desc: 'Front desk or digital check-in',
      icon: UserCheck,
      milestone: 'Guest Arrived',
    },
    { 
      id: 'profile',
      stepNum: '2',
      title: 'Profile Recognized',
      desc: 'VIP tier & preferences retrieved',
      icon: Sparkles,
      milestone: 'Room Activated',
    },
    { 
      id: 'room',
      stepNum: '3',
      title: 'Smart Room',
      desc: 'Smart TV displays welcome screen',
      icon: Tv,
      milestone: 'TV Personalized',
    },
    { 
      id: 'services',
      stepNum: '4',
      title: 'Concierge Services',
      desc: 'Dining, housekeeping & concierge',
      icon: ConciergeBell,
      milestone: 'Services Delivered',
    },
    { 
      id: 'feedback',
      stepNum: '5',
      title: 'Feedback Captured',
      desc: 'Instant EOD stay rating',
      icon: Star,
      milestone: 'Review Collected',
    },
  ];

  return (
    <section id="guest-experience" className="py-24 md:py-28 bg-white relative overflow-hidden">
      
      {/* Background Soft Ambient Light Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-sky-400/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 backdrop-blur-md border border-sky-200/90 text-sky-800 text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
            <HeartHandshake className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>GUEST EXPERIENCE & CRM</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mb-4 font-heading">
            Know Your Guests.{' '}
            <span className="gradient-text-sky block sm:inline mt-1">Personalize Every Stay.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Keep guest profiles, stay activity, service requests, VIP tiers and feedback connected throughout the entire guest journey.
          </p>
        </div>

        {/* GUEST PROFILE CARD DEMONSTRATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
          
          {/* Left Column: Interactive Guest Profile Card */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50/80 rounded-[24px] p-6 sm:p-8 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
              
              {/* Profile Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200/80 gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-sky-500/20">
                    AM
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-extrabold text-slate-900 font-heading">Aarav Mehta</h3>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/90 font-mono">
                        ● Checked In
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">Room 502 — Executive Deluxe Suite (Stay #4)</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                    ID: #GUEST-8842
                  </span>
                </div>
              </div>

              {/* VIP Tier Selector Chips */}
              <div className="mb-6">
                <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider block mb-2 font-mono">
                  Guest Tier Classification
                </span>
                <div className="flex flex-wrap gap-2">
                  {vipTiers.map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setSelectedTier(tier)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none ${
                        selectedTier === tier
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25 ring-1 ring-amber-400'
                          : 'bg-white text-slate-700 border border-slate-200/90 hover:border-amber-400 hover:bg-amber-50/50'
                      }`}
                    >
                      {tier === 'Gold' ? '★ Gold Tier' : tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guest Data Panels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs transition-colors duration-200 hover:border-sky-300">
                  <div className="flex items-center gap-2 text-sky-700 font-bold mb-2">
                    <History className="w-4 h-4" />
                    <span className="font-heading">Stay History</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-600 font-medium">
                    <li>• 4 Total Stays (Total Spent: ₹48,500)</li>
                    <li>• Prefers Extra Pillows & High Floor</li>
                    <li>• Favorite Dining: Paneer Tikka</li>
                  </ul>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs transition-colors duration-200 hover:border-indigo-300">
                  <div className="flex items-center gap-2 text-indigo-700 font-bold mb-2">
                    <Tv className="w-4 h-4" />
                    <span className="font-heading">In-Room TV Connected</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-600 font-medium">
                    <li>• TV Device: Screen #502 (Online)</li>
                    <li>• Welcome Message: Active</li>
                    <li>• Express Bill View Enabled</li>
                  </ul>
                </div>
              </div>

              {/* Recent Request & Feedback */}
              <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/90 flex items-center justify-between text-xs shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-amber-500 text-white font-bold shadow-2xs">
                    <Star className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-amber-950 block font-heading">Guest Rating: 5.0 ★</span>
                    <span className="text-amber-800 text-[11px] font-medium">"Prompt room service and smooth TV ordering!"</span>
                  </div>
                </div>
                <span className="text-[10px] text-amber-800 font-bold font-mono bg-amber-100 px-2 py-0.5 rounded">Today</span>
              </div>

            </div>
          </div>

          {/* Right Column: Key Benefits text */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight leading-snug">
              A Connected Profile for Every Guest.
            </h3>
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              When a returning guest checks in, your front desk and room service teams instantly know their VIP tier, previous stays, dietary preferences, and service history.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-300 transition-colors duration-200">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">VIP Recognition</h4>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mt-0.5">Automatically flag Silver, Gold, Platinum & VVIP guests across staff screens.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/80 hover:border-sky-300 transition-colors duration-200">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 flex-shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-heading">Instant Feedback Capture</h4>
                  <p className="text-xs text-slate-600 font-normal leading-relaxed mt-0.5">Capture guest ratings during the stay via TV or app to resolve issues before checkout.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* WORKFLOW REDESIGN CONTAINER: CONTINUOUS GUEST RECOGNITION LOOP */}
        <div className="bg-white rounded-[20px] p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] relative backdrop-blur-2xl">
          
          {/* Status Bar */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-600 font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>AUTOMATED GUEST RECOGNITION LOOP</span>
            </span>
            
            <span className="text-[11px] font-mono font-bold text-sky-800 bg-sky-50 px-3 py-1 rounded-full border border-sky-200/80">
              Live Operational Workflow
            </span>
          </div>

          <div className="relative">
            
            {/* Horizontal Connection Line behind 5 cards with 3.0s continuous data flow dot */}
            <div className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-[2px] pointer-events-none z-0">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 2" preserveAspectRatio="none" fill="none">
                <line x1="0" y1="1" x2="100" y2="1" stroke="#E2E8F0" strokeWidth="1.5" />
                <circle r="2.5" fill="#0284C7" className="drop-shadow-[0_0_8px_rgba(2,132,199,0.9)]">
                  <animate
                    attributeName="cx"
                    values="0; 100"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            </div>

            {/* 5 Connected Workflow Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative z-10 mb-8">
              {guestJourneyFlow.map((step, idx) => {
                const IconComp = step.icon;
                const isActive = activeStep === idx;

                return (
                  <div
                    key={step.id}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-[16px] p-5 border cursor-pointer relative transition-colors transition-shadow transition-opacity duration-200 ease-out select-none flex flex-col justify-between min-h-[170px] ${
                      isActive
                        ? 'bg-sky-50/70 border-sky-500 shadow-[0_0_20px_rgba(2,132,199,0.15)] ring-1 ring-sky-300/60 z-20'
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
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {step.stepNum}
                      </span>

                      {/* Icon */}
                      <div 
                        className={`p-2.5 rounded-xl transition-colors transition-shadow duration-200 ${
                          isActive
                            ? 'bg-sky-600 text-white shadow-[0_0_12px_rgba(2,132,199,0.35)]'
                            : 'bg-slate-100 text-slate-700 group-hover:bg-sky-600 group-hover:text-white'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      {/* Step Title */}
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-sm block font-heading transition-colors duration-200 ${
                          isActive ? 'font-black text-slate-900' : 'font-extrabold text-slate-800'
                        }`}>
                          {step.title}
                        </span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping flex-shrink-0" />
                        )}
                      </div>

                      {/* Description */}
                      <span className="text-[11px] text-slate-500 font-medium block leading-snug">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PROGRESS INDICATOR MILESTONES UNDERNEATH */}
            <div className="pt-6 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center">
                {guestJourneyFlow.map((step, idx) => {
                  const isCurrent = activeStep === idx;
                  const isDone = activeStep > idx;

                  return (
                    <div 
                      key={idx}
                      className={`p-2.5 rounded-xl border transition-colors duration-200 flex items-center justify-center gap-1.5 ${
                        isCurrent
                          ? 'bg-sky-600 text-white border-sky-600 shadow-2xs font-bold'
                          : isDone
                          ? 'bg-sky-50/90 text-sky-900 border-sky-200/90 font-bold'
                          : 'bg-slate-50 text-slate-500 border-slate-200/60 font-medium'
                      }`}
                    >
                      <span className="text-[11px] font-mono tracking-tight font-heading">
                        {step.milestone}
                      </span>
                      {isCurrent && <ChevronRight className="w-3.5 h-3.5 text-white" />}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
