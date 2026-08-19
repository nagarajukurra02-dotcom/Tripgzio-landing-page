import React, { useState, useEffect } from 'react';
import { 
  Tv, Utensils, BedDouble, HelpCircle, Film, Receipt, 
  Star, Settings, Wifi, CheckCircle2, ArrowRight, Sparkles,
  CloudSun, ShieldCheck, Cpu, Bell, ChevronRight, Check
} from 'lucide-react';

export default function TVMockup() {
  const [activeTileIndex, setActiveTileIndex] = useState(2); // 'dining' active by default
  const [notificationIndex, setNotificationIndex] = useState(0);
  const [requestProgress, setRequestProgress] = useState(0); // 0: Idle, 1: Submitted, 2: Assigned, 3: Completed

  const tvTiles = [
    { id: 'streaming', title: 'Streaming Apps', desc: 'Netflix, Prime & Cast', icon: Film, color: 'bg-rose-600' },
    { id: 'dining', title: 'Room Dining', desc: 'Fresh Hot Meals', icon: Utensils, color: 'bg-amber-500' },
    { id: 'housekeeping', title: 'Housekeeping', desc: 'Towels & Cleaning', icon: BedDouble, color: 'bg-teal-500' },
    { id: 'concierge', title: 'Front Desk', desc: 'Concierge Requests', icon: HelpCircle, color: 'bg-sky-500' },
    { id: 'checkout', title: 'Express Checkout', desc: 'Folio Settlement', icon: Receipt, color: 'bg-indigo-500' },
    { id: 'feedback', title: 'Guest Feedback', desc: 'Rate Your Stay', icon: Star, color: 'bg-purple-500' },
    { id: 'live-tv', title: 'Live Channels', desc: 'HD Satellite TV', icon: Tv, color: 'bg-blue-600' },
    { id: 'settings', title: 'TV Settings', desc: 'WiFi & Audio', icon: Settings, color: 'bg-slate-700' },
  ];

  const liveNotifications = [
    { text: '🍽 Kitchen Accepted Order #KDS-409', time: 'Just now', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    { text: '✔ Housekeeping Completed Room Cleaning', time: '2m ago', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    { text: '☕ Coffee Delivered to Room 502', time: '5m ago', color: 'bg-sky-500/20 text-sky-300 border-sky-500/40' },
    { text: '🚪 Express Checkout Available Tomorrow', time: '10m ago', color: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
  ];

  // Auto remote navigation loop (cycles every 5 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTileIndex((prev) => (prev + 1) % tvTiles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [tvTiles.length]);

  // Live notification rotation loop
  useEffect(() => {
    const notifTimer = setInterval(() => {
      setNotificationIndex((prev) => (prev + 1) % liveNotifications.length);
    }, 4000);
    return () => clearInterval(notifTimer);
  }, [liveNotifications.length]);

  const handleSimulateRequest = () => {
    setRequestProgress(1);
    setTimeout(() => setRequestProgress(2), 1500);
    setTimeout(() => setRequestProgress(3), 3000);
    setTimeout(() => setRequestProgress(0), 6000);
  };

  const currentTile = tvTiles[activeTileIndex];
  const activeNotification = liveNotifications[notificationIndex];

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      
      {/* Soft Ambient Blue Glow Behind TV */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[80%] bg-sky-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* SLIM ALUMINUM BEZEL TV FRAME */}
      <div className="rounded-[24px] bg-[#0A0F1D] p-3 sm:p-4 shadow-[0_30px_90px_rgba(2,132,199,0.2)] border-[3px] border-slate-700/80 relative overflow-hidden">
        
        {/* TV Screen Display (Dark TV OS Theme) */}
        <div className="rounded-[18px] bg-gradient-to-br from-[#0F172A] via-[#0B132B] to-[#070C1A] text-white p-5 sm:p-7 relative border border-slate-800/90 min-h-[460px] flex flex-col justify-between overflow-hidden">
          
          {/* TOP STATUS BAR (WiFi, Chromecast, PMS Online, Room 502, Time) */}
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800/90 pb-4 gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-sky-600/30 font-mono">
                GZ
              </div>
              <div>
                <span className="text-[9px] font-extrabold tracking-widest text-sky-400 uppercase block font-mono">
                  GRAND CITY HOTEL & RESORT
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-white font-heading leading-tight">
                  👋 Welcome Back, Aarav Mehta
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300 font-mono">
              <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
                <Wifi className="w-3.5 h-3.5 text-emerald-400 animate-pulse" /> Hotel-5G
              </span>
              <span className="flex items-center gap-1 bg-slate-800/80 px-2.5 py-1 rounded-lg border border-slate-700">
                <CloudSun className="w-3.5 h-3.5 text-amber-400" /> 27°C Sunny
              </span>
              <span className="bg-sky-950 text-sky-300 border border-sky-800 px-2.5 py-1 rounded-lg font-bold">
                Room 502
              </span>
              <span className="text-slate-400">12:45 PM</span>
            </div>
          </div>

          {/* GUEST DASHBOARD METRICS STRIP */}
          <div className="my-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold font-mono">
                ★ VIP Gold Member
              </span>
              <span className="text-slate-400 text-[11px]">3 Nights Remaining • Late Checkout Included</span>
            </div>

            {/* LIVE NOTIFICATION OVERLAY PILL */}
            <div className={`px-3 py-1 rounded-lg border text-[11px] font-mono font-medium flex items-center gap-2 transition-all duration-300 ${activeNotification.color}`}>
              <Bell className="w-3.5 h-3.5 animate-pulse" />
              <span>{activeNotification.text}</span>
            </div>
          </div>

          {/* SMART TV OS TILES GRID (Remote Navigation Simulation) */}
          <div className="my-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest font-mono">
                IN-ROOM SERVICES (SMART TV OS)
              </span>
              <span className="text-[10px] text-sky-400 bg-sky-950/80 border border-sky-800/80 px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                Remote Focus: {currentTile.title}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {tvTiles.map((tile, idx) => {
                const TileIcon = tile.icon;
                const isSelected = activeTileIndex === idx;

                return (
                  <button
                    key={tile.id}
                    onClick={() => setActiveTileIndex(idx)}
                    className={`p-3.5 rounded-[14px] text-left transition-colors transition-shadow duration-200 ease-out cursor-pointer relative overflow-hidden border select-none ${
                      isSelected
                        ? 'bg-slate-800/90 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.3)] ring-2 ring-sky-400/50 z-10'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 z-0'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-8 h-8 rounded-lg ${tile.color} text-white flex items-center justify-center shadow-xs`}>
                        <TileIcon className="w-4 h-4" />
                      </div>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                      )}
                    </div>
                    <h4 className="font-extrabold text-white text-xs font-heading leading-tight">{tile.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-normal">{tile.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BOTTOM LIVE REQUEST & PMS ECOSYSTEM DISPATCH PANEL */}
          <div className="bg-slate-950/90 rounded-xl p-3.5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs mt-3">
            <div className="flex items-center gap-3">
              <span className="text-slate-300 font-medium">Need Extra Towels in Room 502?</span>
            </div>

            <div className="flex items-center gap-3">
              {requestProgress > 0 ? (
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className={`px-2 py-0.5 rounded border ${
                    requestProgress >= 1 ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' : 'text-slate-500'
                  }`}>Submitted ✓</span>
                  <span>→</span>
                  <span className={`px-2 py-0.5 rounded border ${
                    requestProgress >= 2 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'text-slate-500'
                  }`}>Assigned ✓</span>
                  <span>→</span>
                  <span className={`px-2 py-0.5 rounded border ${
                    requestProgress >= 3 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'text-slate-500'
                  }`}>Completed ✓</span>
                </div>
              ) : (
                <button
                  onClick={handleSimulateRequest}
                  className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Request Housekeeping</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

        </div>

        {/* TV Stand Base */}
        <div className="w-36 h-3 bg-slate-800 mx-auto rounded-b-lg -mt-1 shadow-md" />
      </div>

      {/* CONNECTED PMS ECOSYSTEM WORKFLOW STRIP (TV -> PMS -> Staff) */}
      <div className="mt-8 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.06)] backdrop-blur-2xl">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-600 font-mono flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-600" />
            <span>CONNECTED PMS ECOSYSTEM FLOW</span>
          </span>
          <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-200">
            Real-Time Socket Stream
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center text-xs font-mono font-bold">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-slate-800">
            Smart TV App
          </div>
          <div className="p-3 bg-sky-50 rounded-xl border border-sky-300 text-sky-900 shadow-2xs">
            TripGZIO PMS
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-slate-800">
            Kitchen / Housekeeping
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-slate-800">
            Front Desk
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-800">
            Room Folio Billing
          </div>
        </div>
      </div>

    </div>
  );
}
