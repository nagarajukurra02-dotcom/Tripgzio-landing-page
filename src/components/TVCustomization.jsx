import React, { useState, useEffect } from 'react';
import { 
  Tv, Cpu, Utensils, BedDouble, HelpCircle, Receipt, 
  Star, Film, Sparkles, Wifi, ShieldCheck, CheckCircle2, 
  Cast, BellRing, Settings, Activity, Users, Building2, LayoutGrid
} from 'lucide-react';

export default function TVCustomization() {
  const [activeCategory, setActiveCategory] = useState('entertainment');
  const [hoveredModule, setHoveredModule] = useState(null);
  const [activeOperationalStep, setActiveOperationalStep] = useState(0);

  // 6 Real Hotel Operations Workflows
  const operationalEvents = [
    '🛎️ Reservation Created — VIP Guest Aarav Mehta booked Suite 502',
    '🔑 Front Desk assigned Room 502 & issued Digital Key',
    '📺 Smart TV Activated in Room 502 — Welcome message rendered',
    '🍽️ In-Room Dining Order #409 (Paneer Tikka) dispatched to Kitchen KDS',
    '🧹 Housekeeping completed Room 306 turndown & verified clean',
    '💳 Express Checkout completed — In-Room Dining bill posted to Folio #502',
  ];

  // Rotate real hotel operations event stream every 3.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveOperationalStep((prev) => (prev + 1) % operationalEvents.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [operationalEvents.length]);

  // 8 Hotel Operations Department Nodes
  const departmentNodes = [
    { id: 'front-desk', title: 'Front Desk', metric: '18 Check-ins', chip: 'Queue: 2 Guests', icon: HelpCircle, accent: 'text-sky-600 bg-sky-50 border-sky-200' },
    { id: 'guests', title: 'Guests CRM', metric: '126 In-House', chip: 'VIP Profiles', icon: Users, accent: 'text-purple-600 bg-purple-50 border-purple-200' },
    { id: 'housekeeping', title: 'Housekeeping', metric: '4 Tasks SLA', chip: '3 min Response', icon: BedDouble, accent: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { id: 'kitchen', title: 'Kitchen KDS', metric: '6 Active Orders', chip: '12 min Prep SLA', icon: Utensils, accent: 'text-amber-600 bg-amber-50 border-amber-200' },
    { id: 'smart-tv', title: 'Smart TV OS', metric: '128 Online', chip: 'Socket Live (99.9%)', icon: Tv, accent: 'text-cyan-600 bg-cyan-50 border-cyan-200' },
    { id: 'billing', title: 'Billing & Folio', metric: '8 Open Folios', chip: 'Live Sync Active', icon: Receipt, accent: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { id: 'analytics', title: 'Analytics', metric: 'Live KPI Sync', chip: '12 Dashboards', icon: Activity, accent: 'text-rose-600 bg-rose-50 border-rose-200' },
    { id: 'rooms', title: 'Rooms & Keys', metric: '150 Property Grid', chip: 'Smart Lock Ready', icon: Building2, accent: 'text-teal-600 bg-teal-50 border-teal-200' },
  ];

  const featureCategories = [
    { id: 'entertainment', label: 'Entertainment', icon: Film },
    { id: 'services', label: 'Guest Services', icon: Utensils },
    { id: 'engagement', label: 'Guest Engagement', icon: Star },
    { id: 'operations', label: 'Operations & Security', icon: ShieldCheck },
  ];

  const featureCards = {
    entertainment: [
      { id: 'streaming', title: 'Streaming Apps', desc: 'Netflix, Prime Video & Disney+ integrated', icon: Film, connectedTo: 'PMS Guest Auth', avgResponse: 'Instant' },
      { id: 'livetv', title: 'Live TV Channels', desc: 'HD Satellite TV & custom resort channels', icon: Tv, connectedTo: 'IPTV Streamer', avgResponse: '60 FPS' },
      { id: 'casting', title: 'Cast & Mirror Screen', desc: 'Secure Apple AirPlay & Google Chromecast', icon: Cast, connectedTo: 'Room Isolated Wi-Fi', avgResponse: '< 100ms' },
    ],
    services: [
      { id: 'dining', title: 'In-Room Dining', desc: 'Direct order dispatch to Kitchen KDS screen', icon: Utensils, connectedTo: 'Kitchen KDS & Folio', avgResponse: '12 min ETA' },
      { id: 'housekeeping', title: 'Housekeeping Requests', desc: 'Request extra towels, cleaning & turndown', icon: BedDouble, connectedTo: 'Housekeeping App', avgResponse: '4 min Avg' },
      { id: 'frontdesk', title: 'Front Desk Concierge', desc: 'Wakeup calls, taxi booking & luggage help', icon: HelpCircle, connectedTo: 'Front Desk Matrix', avgResponse: '2 min Avg' },
    ],
    engagement: [
      { id: 'feedback', title: 'Guest Feedback', desc: 'Instant in-stay rating & service recovery', icon: Star, connectedTo: 'CRM Profile Engine', avgResponse: 'Real-time' },
      { id: 'announcements', title: 'Resort Announcements', desc: 'Broadcast spa deals & emergency alerts', icon: BellRing, connectedTo: 'Broadcast Server', avgResponse: '< 1 sec' },
    ],
    operations: [
      { id: 'checkout', title: 'Express Checkout', desc: 'Review folio, pay bill & checkout from TV', icon: Receipt, connectedTo: 'Payment Gateway', avgResponse: 'Instant' },
      { id: 'settings', title: 'TV Settings & Wi-Fi', desc: 'One-click QR Wi-Fi connect & audio controls', icon: Settings, connectedTo: 'Network Controller', avgResponse: 'Online' },
      { id: 'health', title: 'Device Health Diagnostics', desc: 'Remote screen status & network latency log', icon: Activity, connectedTo: 'Device Telemetry', avgResponse: '99.98% SLA' },
    ],
  };

  return (
    <div className="space-y-16">
      
      {/* CONNECTED PMS ARCHITECTURE & REAL HOTEL OPERATIONS CANVAS */}
      <div className="bg-white rounded-[20px] p-6 sm:p-8 lg:p-12 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] relative overflow-hidden backdrop-blur-2xl">
        
        {/* Subtle Background Blueprint Grid Overlay (5% opacity) */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

        {/* TOP STATUS BAR WITH OPERATIONAL TELEMETRY */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-slate-200/80 gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 shadow-2xs">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 font-heading tracking-tight">Connected PMS System Architecture</h3>
              <p className="text-xs text-slate-500 font-medium">Real-time socket synchronization connecting 8 hotel departments</p>
            </div>
          </div>

          {/* ANIMATED STATUS BADGE */}
          <div className="flex items-center gap-2 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/25 font-mono text-xs font-bold text-emerald-700">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>LIVE SYNC ACTIVE — 8 DEPARTMENTS SYNCHRONIZED</span>
          </div>
        </div>

        {/* LIVE ROTATING REAL HOTEL OPERATIONS EVENT BAR */}
        <div className="mb-10 p-3.5 bg-[#0F172A] text-white rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono shadow-md relative z-10 overflow-hidden">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
            <span className="text-sky-400 font-bold uppercase tracking-wider flex-shrink-0">LIVE OPERATIONS STREAM:</span>
            <span className="text-slate-200 font-sans font-medium transition-all duration-300">
              {operationalEvents[activeOperationalStep]}
            </span>
          </div>
          <span className="text-[10px] bg-slate-800 text-sky-300 px-2.5 py-0.5 rounded border border-slate-700 hidden sm:inline-block font-bold font-mono">
            Latency: 1.8ms
          </span>
        </div>

        {/* REAL HOTEL OPERATIONS CONNECTED BOARD */}
        <div className="relative p-6 sm:p-10 lg:p-12 bg-slate-50/60 rounded-2xl border border-slate-200/80 shadow-2xs mb-4 overflow-hidden">
          
          {/* Soft Radial Ambient Blue Glow behind PMS Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />

          {/* Extremely Subtle Connector Lines (1px thin, 10% opacity) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
            <svg className="w-full h-full" viewBox="0 0 800 450" preserveAspectRatio="none" fill="none">
              <path d="M 400 225 L 160 100" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
              <path d="M 400 225 L 400 80" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
              <path d="M 400 225 L 640 100" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
              <path d="M 400 225 L 160 350" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
              <path d="M 400 225 L 400 370" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
              <path d="M 400 225 L 640 350" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="3 3" />
            </svg>
          </div>

          {/* CENTER HERO: TRIPGZIO PMS HUB */}
          <div className="relative z-20 text-center my-6">
            <div className="inline-flex flex-col items-center p-6 sm:p-7 rounded-[24px] bg-gradient-to-tr from-[#0F172A] via-[#16243D] to-[#1E3A8A] text-white shadow-[0_30px_80px_rgba(37,99,235,0.20)] border border-sky-400/50 relative animate-float-subtle backdrop-blur-xl">
              
              <span className="absolute -top-2 -right-2 flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-sky-300"></span>
              </span>

              <Cpu className="w-10 h-10 mb-2 text-sky-400" />
              <span className="text-lg sm:text-xl font-black font-heading tracking-wide">TripGZIO PMS HUB</span>
              <span className="text-xs text-sky-200 font-semibold mt-0.5">Central Operational Core</span>
              
              <div className="mt-3 pt-2.5 border-t border-slate-700/80 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-sky-300 font-bold">
                <span>Socket Connected</span>
                <span>•</span>
                <span>128 req/sec</span>
                <span>•</span>
                <span>99.99% Uptime</span>
              </div>
            </div>
          </div>

          {/* 8 DEPARTMENT CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full relative z-10">
            {departmentNodes.map((node) => {
              const NodeIcon = node.icon;
              const isHovered = hoveredModule === node.id;

              return (
                <div
                  key={node.id}
                  onMouseEnter={() => setHoveredModule(node.id)}
                  onMouseLeave={() => setHoveredModule(null)}
                  className={`p-4.5 rounded-[16px] border transition-all duration-250 ease-out cursor-pointer select-none flex flex-col justify-between min-h-[110px] group ${
                    isHovered
                      ? 'bg-white border-sky-500 shadow-xl ring-2 ring-sky-300/60 z-30 -translate-y-0.5'
                      : 'bg-white/95 border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:border-sky-400 hover:shadow-md z-10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl border transition-colors duration-200 ${node.accent}`}>
                        <NodeIcon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-900 font-heading leading-tight">
                          {node.title}
                        </h4>
                        <span className="text-[11px] text-slate-500 font-mono font-medium">{node.metric}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>{node.chip}</span>
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Synced
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* CATEGORIZED FEATURE GRID */}
      <div className="bg-white rounded-[20px] p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] relative backdrop-blur-2xl">
        
        <div className="text-center max-w-[600px] mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/80 backdrop-blur-md border border-sky-200/90 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <LayoutGrid className="w-3.5 h-3.5 text-sky-600" />
            <span>COMPLETE TV CAPABILITIES</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
            Categorized In-Room Features
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-normal mt-1">
            Every feature card communicates with TripGZIO PMS in real time
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {featureCategories.map((cat) => {
            const CatIcon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 ring-1 ring-sky-400'
                    : 'bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <CatIcon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featureCards[activeCategory].map((card) => {
            const CardIcon = card.icon;

            return (
              <div
                key={card.id}
                className="bg-white p-5 rounded-[16px] border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.06)] hover:border-sky-400 hover:shadow-lg transition-colors transition-shadow duration-200 ease-out cursor-pointer select-none group flex flex-col justify-between min-h-[160px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200/80 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <CardIcon className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>Connected</span>
                    </span>
                  </div>

                  <h4 className="text-base font-extrabold text-slate-900 font-heading mb-1">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-normal leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Target: {card.connectedTo}</span>
                  <span className="font-bold text-sky-700">{card.avgResponse}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
