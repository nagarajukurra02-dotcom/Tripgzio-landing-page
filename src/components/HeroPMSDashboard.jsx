import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Users, BedDouble, Tv, CheckCircle2, Clock, 
  Sparkles, ConciergeBell, Check, Utensils
} from 'lucide-react';

export default function HeroPMSDashboard() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [scenarioStep, setScenarioStep] = useState(3);
  const [activityIndex, setActivityIndex] = useState(0);

  // Counter animation values
  const [counters, setCounters] = useState({
    occupancy: 0,
    guests: 0,
    roomsReady: 0,
    connectedTv: 0,
  });

  // Animated counters on mount (1s ease-out)
  useEffect(() => {
    const duration = 1000;
    const steps = 25;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setCounters({
        occupancy: Math.round(78 * progress),
        guests: Math.round(126 * progress),
        roomsReady: Math.round(42 * progress),
        connectedTv: Math.round(96 * progress),
      });

      if (currentStep >= steps) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const scenarios = [
    {
      room: "ROOM 502",
      type: "Housekeeping Request",
      request: "Extra Towels",
      targetDept: "Housekeeping",
      deptIcon: BedDouble,
      steps: [
        { label: "Requested", time: "10:14 AM" },
        { label: "Assigned", time: "10:14 AM" },
        { label: "In Progress", time: "10:15 AM" },
        { label: "Completed ✓", time: "10:18 AM" },
      ]
    },
    {
      room: "ROOM 304",
      type: "In-Room Dining",
      request: "Paneer Tikka & Beverages",
      targetDept: "Kitchen KDS",
      deptIcon: Utensils,
      steps: [
        { label: "Order Received", time: "12:30 PM" },
        { label: "Preparing", time: "12:35 PM" },
        { label: "Ready for Delivery", time: "12:40 PM" },
        { label: "Delivered ✓", time: "12:44 PM" },
      ]
    }
  ];

  const liveJourneyEvents = [
    { time: "Just now", label: "New Reservation", detail: "Room 502 — Executive Suite", icon: Users, color: "text-sky-800 bg-sky-50 border-sky-200" },
    { time: "2m ago", label: "Room Assigned", detail: "Room 502 — High Floor Preference", icon: BedDouble, color: "text-indigo-800 bg-indigo-50 border-indigo-200" },
    { time: "4m ago", label: "Guest Checked In", detail: "Aarav Mehta (Gold VIP)", icon: CheckCircle2, color: "text-emerald-800 bg-emerald-50 border-emerald-200" },
    { time: "5m ago", label: "Smart TV Activated", detail: "Room 502 TV Screen Connected", icon: Tv, color: "text-cyan-800 bg-cyan-50 border-cyan-200" },
    { time: "7m ago", label: "Guest Service Request", detail: "Extra Towels requested via TV", icon: ConciergeBell, color: "text-amber-800 bg-amber-50 border-amber-200" },
    { time: "9m ago", label: "Housekeeping Completed", detail: "Room 304 Turnover Finished", icon: Sparkles, color: "text-teal-800 bg-teal-50 border-teal-200" },
    { time: "12m ago", label: "Checkout Ready", detail: "Express TV Settlement Completed", icon: Check, color: "text-blue-800 bg-blue-50 border-blue-200" },
  ];

  useEffect(() => {
    const scenarioTimer = setInterval(() => {
      setScenarioIndex((prev) => (prev + 1) % scenarios.length);
      setScenarioStep(0);
    }, 5500);
    return () => clearInterval(scenarioTimer);
  }, []);

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setScenarioStep((prev) => (prev < 3 ? prev + 1 : 3));
    }, 1100);
    return () => clearInterval(stepTimer);
  }, [scenarioIndex]);

  useEffect(() => {
    const journeyTimer = setInterval(() => {
      setActivityIndex((prev) => (prev + 1) % liveJourneyEvents.length);
    }, 3000);
    return () => clearInterval(journeyTimer);
  }, []);

  const currentScenario = scenarios[scenarioIndex % scenarios.length] || scenarios[0];
  const DeptIcon = currentScenario.deptIcon || BedDouble;

  return (
    <div className="relative w-full max-w-[720px] lg:max-w-[740px] mx-auto animate-float-subtle select-none">
      
      {/* Background Soft Blue Glow Effect */}
      <div className="absolute -top-10 -right-10 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl -z-10 animate-pulse-glow" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl -z-10" />

      {/* Main Outer Application Frame */}
      <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_30px_70px_rgba(2,132,199,0.15)] overflow-hidden">
        
        {/* Dashboard Top Window Bar (#0B1F3A to #132B4E) */}
        <div className="bg-gradient-to-r from-[#0B1F3A] to-[#132B4E] text-white px-4 sm:px-5 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            </div>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-700/80">
              <span className="text-xs font-bold text-white tracking-tight font-heading">TripGZIO PMS</span>
              <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider hidden sm:inline font-semibold">LIVE PROPERTY OVERVIEW</span>
            </div>
          </div>
          
          {/* Animated LIVE Indicator */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[11px] font-extrabold text-emerald-400 tracking-wider uppercase font-mono">LIVE</span>
              <span className="text-[10px] text-slate-300 font-mono hidden sm:inline font-medium">Updated 2 sec ago</span>
            </div>
          </div>
        </div>

        {/* Dashboard Body Content */}
        <div className="p-4 bg-slate-50/60">
          
          {/* 6 CORE METRICS WITH DISTINCT COLOR HIERARCHY */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-3">
            
            {/* Card 1: Revenue (GREEN) */}
            <div className="bg-white p-3 rounded-xl border border-emerald-200/80 shadow-2xs hover:border-emerald-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Today's Revenue</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">₹</span>
              </div>
              <span className="text-xl sm:text-2xl font-black text-emerald-600 font-heading block">
                ₹2.4L
              </span>
              <span className="text-[11px] font-semibold text-slate-500 block">ADR: ₹5,850</span>
            </div>

            {/* Card 2: Occupancy (BLUE) */}
            <div className="bg-white p-3 rounded-xl border border-sky-200/80 shadow-2xs hover:border-sky-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Occupancy</span>
                <TrendingUp className="w-3.5 h-3.5 text-sky-600" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-sky-600 font-heading block">
                {counters.occupancy}%
              </span>
              <span className="text-[11px] font-semibold text-slate-500 block">117 / 150 Rooms</span>
            </div>

            {/* Card 3: Active Guests (PURPLE) */}
            <div className="bg-white p-3 rounded-xl border border-purple-200/80 shadow-2xs hover:border-purple-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Active Guests</span>
                <Users className="w-3.5 h-3.5 text-purple-600" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-purple-600 font-heading block">
                {counters.guests}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 block">14 Arrivals Today</span>
            </div>

            {/* Card 4: Pending Requests (ORANGE) */}
            <div className="bg-white p-3 rounded-xl border border-amber-200/80 shadow-2xs hover:border-amber-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Pending Requests</span>
                <ConciergeBell className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-amber-600 font-heading block">
                8
              </span>
              <span className="text-[11px] text-amber-700 font-bold block">Avg SLA: 08m</span>
            </div>

            {/* Card 5: Device Health / Connected TVs (TEAL/EMERALD) */}
            <div className="bg-white p-3 rounded-xl border border-teal-200/80 shadow-2xs hover:border-teal-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Connected Devices</span>
                <Tv className="w-3.5 h-3.5 text-teal-600" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-teal-600 font-heading block">
                {counters.connectedTv}%
              </span>
              <span className="text-[11px] text-teal-700 font-bold block">Smart TVs Online</span>
            </div>

            {/* Card 6: Rooms Ready (INDIGO) */}
            <div className="bg-white p-3 rounded-xl border border-indigo-200/80 shadow-2xs hover:border-indigo-400 transition-colors transition-shadow duration-200">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-[11px] font-bold text-slate-600">Rooms Ready</span>
                <BedDouble className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <span className="text-xl sm:text-2xl font-black text-indigo-600 font-heading block">
                {counters.roomsReady}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 block">Inspected</span>
            </div>

          </div>

          {/* LIVE HOTEL ACTIVITY STREAM */}
          <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs mb-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 font-heading">
                <Clock className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
                LIVE HOTEL ACTIVITY
              </span>
              <span className="text-[11px] font-mono text-slate-500 font-semibold">Processing Stream</span>
            </div>

            <div className="overflow-hidden">
              {liveJourneyEvents.map((evt, idx) => {
                if (idx !== activityIndex) return null;
                const EvtIcon = evt.icon;
                return (
                  <div 
                    key={idx} 
                    className={`p-2.5 rounded-lg border flex items-center justify-between transition-colors transition-opacity duration-200 animate-in fade-in slide-in-from-bottom-2 ${evt.color}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1 rounded bg-white shadow-2xs">
                        <EvtIcon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="font-extrabold text-xs block leading-tight text-slate-900">{evt.label}</span>
                        <span className="text-[11px] font-medium text-slate-700">{evt.detail}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold bg-white/90 text-slate-700 px-2 py-0.5 rounded shadow-2xs">
                      {evt.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* INTEGRATED SMART TV ↔ PMS WORKFLOW CARD */}
          <div className="bg-white rounded-xl p-3 border border-sky-200/90 shadow-2xs relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-sky-600 text-white font-bold font-mono text-[10px]">
                  {currentScenario.room}
                </span>
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Tv className="w-3.5 h-3.5 text-sky-600" />
                  Smart TV <span className="text-emerald-700 font-mono text-[11px] font-bold">● Online</span>
                </span>
              </div>
              
              <span className="text-[11px] font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 font-mono uppercase">
                {currentScenario.type}
              </span>
            </div>

            {/* Guest Request Box */}
            <div className="mb-2 bg-slate-50 p-2 rounded-lg border border-slate-200/90 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-slate-600 uppercase tracking-wider block font-bold">Guest Request on TV</span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-900 font-heading">"{currentScenario.request}"</span>
              </div>
              <div className="p-1.5 rounded bg-sky-100 text-sky-700">
                <DeptIcon className="w-4 h-4" />
              </div>
            </div>

            {/* 3-Node Connected Pipeline Flow */}
            <div className="grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold mb-2">
              <div className="p-1 rounded bg-slate-100 border border-slate-200 text-slate-800">
                <span>Room TV</span>
              </div>
              <div className="p-1 rounded bg-sky-600 text-white font-extrabold shadow-2xs">
                <span>TripGZIO PMS</span>
              </div>
              <div className="p-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-900">
                <span>{currentScenario.targetDept}</span>
              </div>
            </div>

            {/* Live Status Progress Bar */}
            <div className="grid grid-cols-4 gap-1 pt-1 border-t border-slate-100">
              {currentScenario.steps.map((st, idx) => {
                const isDone = idx <= scenarioStep;
                const isCurrent = idx === scenarioStep;
                return (
                  <div 
                    key={idx} 
                    className={`p-1.5 rounded text-center transition-colors duration-200 ${
                      isCurrent 
                        ? 'bg-emerald-600 text-white font-bold shadow-2xs' 
                        : isDone 
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold' 
                          : 'bg-slate-50 text-slate-500 font-medium'
                    }`}
                  >
                    <span className="block text-[10px] truncate font-mono font-bold">{st.label}</span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>

      {/* Floating Active Status Badge */}
      <div className="absolute -bottom-3 right-4 z-20 hidden sm:block">
        <div className="px-3 py-1.5 rounded-full border border-slate-200/90 bg-white/95 shadow-md flex items-center gap-2 backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-bold text-slate-800 font-heading">
            PMS ↔ Smart TV Connected
          </span>
          <span className="text-[10px] font-mono text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded font-bold">Active</span>
        </div>
      </div>

    </div>
  );
}
