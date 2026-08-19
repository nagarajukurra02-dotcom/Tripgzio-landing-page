import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, BedDouble, Utensils, Receipt, 
  BarChart3, Tv, UserCheck, Sparkles, Clock, KeyRound, Cpu, CheckCircle2, Activity
} from 'lucide-react';

export default function ProductOverviewEcosystem() {
  const [hoveredModule, setHoveredModule] = useState(null);
  const [activeOperationalStep, setActiveOperationalStep] = useState(0);

  // 8 Real-World Hotel Operational Workflow Events (Rotates every 3 seconds)
  const operationalWorkflows = [
    {
      id: 'frontdesk',
      chip: '⚡ Reservation Created',
      streamText: '🛎️ New Reservation #RES-8902 Created — Executive Suite 502 booked for VIP Aarav Mehta',
      deptName: 'Front Desk'
    },
    {
      id: 'rooms',
      chip: '🔑 Room Assigned',
      streamText: '🏨 Front Desk assigned Room 502 & issued Smart Mobile Digital Key',
      deptName: 'Rooms & Keys'
    },
    {
      id: 'smarttv',
      chip: '📺 Welcome Screen Active',
      streamText: '📺 Smart TV Activated in Room 502 — Personal Welcome Screen & Resort Directory rendered',
      deptName: 'Smart TV'
    },
    {
      id: 'kitchen',
      chip: '🍽️ Order Received',
      streamText: '🍽️ Kitchen KDS received In-Room Dining Order #409 (Paneer Tikka & Sparkling Water)',
      deptName: 'Kitchen KDS'
    },
    {
      id: 'housekeeping',
      chip: '🧹 Turndown Completed',
      streamText: '🧹 Housekeeping completed Room 306 turndown & verified clean status',
      deptName: 'Housekeeping'
    },
    {
      id: 'guests',
      chip: '👤 VIP Profile Synced',
      streamText: '👤 Guest Profile Recognized — High-floor preference & extra pillow request logged',
      deptName: 'Guest CRM'
    },
    {
      id: 'billing',
      chip: '💳 Charge Posted ($45.00)',
      streamText: '💳 In-Room Dining Charge ($45.00) posted automatically to Folio #502',
      deptName: 'Billing & Folios'
    },
    {
      id: 'analytics',
      chip: '📊 KPI Logged',
      streamText: '📊 Analytics updated — Property Occupancy at 94.2%, Avg Order SLA: 3.4 mins',
      deptName: 'Analytics'
    }
  ];

  // Auto-cycle through real-world operational events every 3 seconds
  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setActiveOperationalStep((prev) => (prev + 1) % operationalWorkflows.length);
    }, 3000);
    return () => clearInterval(cycleTimer);
  }, [operationalWorkflows.length]);

  const currentEvent = operationalWorkflows[activeOperationalStep];

  // 8 Operational Department Modules
  const modules = [
    {
      id: 'frontdesk',
      name: 'FRONT DESK',
      benefit: 'Reservations & Check-in',
      icon: UserCheck,
      microCopy: 'Keep reservations, rooms and arrivals connected.',
      gridClass: 'lg:col-span-4',
      lineCoords: { x: 22, y: 14 },
      curveControl: { cx: 34, y: 24 }
    },
    {
      id: 'guests',
      name: 'GUESTS',
      benefit: 'Profiles & Requests',
      icon: Users,
      microCopy: 'Centralize guest profiles, VIP status and preferences.',
      gridClass: 'lg:col-span-4 lg:col-start-9',
      lineCoords: { x: 78, y: 14 },
      curveControl: { cx: 66, y: 24 }
    },
    {
      id: 'rooms',
      name: 'ROOMS',
      benefit: 'Availability & Status',
      icon: KeyRound,
      microCopy: 'Instant room status and key availability updates.',
      gridClass: 'lg:col-span-4',
      lineCoords: { x: 22, y: 38 },
      curveControl: { cx: 34, y: 41 }
    },
    {
      id: 'housekeeping',
      name: 'HOUSEKEEPING',
      benefit: 'Room Readiness',
      icon: BedDouble,
      microCopy: 'Keep room readiness visible across teams.',
      gridClass: 'lg:col-span-4',
      lineCoords: { x: 78, y: 38 },
      curveControl: { cx: 66, y: 41 }
    },
    {
      id: 'billing',
      name: 'BILLING',
      benefit: 'Folios & Payments',
      icon: Receipt,
      microCopy: 'Automate folio charges and company settlements.',
      gridClass: 'lg:col-span-4',
      lineCoords: { x: 22, y: 62 },
      curveControl: { cx: 34, y: 55 }
    },
    {
      id: 'kitchen',
      name: 'KITCHEN',
      benefit: 'Orders & Delivery',
      icon: Utensils,
      microCopy: 'Sync in-room dining orders directly with kitchen staff.',
      gridClass: 'lg:col-span-4 lg:col-start-9',
      lineCoords: { x: 78, y: 62 },
      curveControl: { cx: 66, y: 55 }
    },
    {
      id: 'analytics',
      name: 'ANALYTICS',
      benefit: 'Performance Insights',
      icon: BarChart3,
      microCopy: 'Monitor real-time occupancy trends and resolution times.',
      gridClass: 'lg:col-span-4 lg:col-start-3',
      lineCoords: { x: 35, y: 86 },
      curveControl: { cx: 41, y: 68 }
    },
    {
      id: 'smarttv',
      name: 'SMART TV',
      benefit: 'In-Room Experience',
      icon: Tv,
      microCopy: 'Connect guest-room interactions with hotel operations.',
      gridClass: 'lg:col-span-4 lg:col-start-7',
      lineCoords: { x: 65, y: 86 },
      curveControl: { cx: 59, y: 68 }
    }
  ];

  // Helper renderer for a department card
  const renderModuleCard = (mod) => {
    const IconComp = mod.icon;
    const isHovered = hoveredModule === mod.id;
    const isCycleActive = currentEvent.id === mod.id;
    const isAnyHovered = Boolean(hoveredModule);

    return (
      <div
        key={mod.id}
        onMouseEnter={() => setHoveredModule(mod.id)}
        onMouseLeave={() => setHoveredModule(null)}
        className={`${mod.gridClass} p-5 rounded-2xl border cursor-pointer relative transition-all duration-300 ease-out select-none overflow-hidden ${
          isHovered || isCycleActive
            ? 'bg-white border-sky-400 shadow-xl shadow-sky-500/10 ring-2 ring-sky-300/80 opacity-100 z-20 -translate-y-0.5'
            : isAnyHovered
            ? 'bg-slate-50/40 border-slate-200/50 opacity-50 z-10'
            : 'bg-slate-50/80 border-slate-200/90 hover:bg-white hover:border-sky-400 hover:shadow-lg opacity-100 z-10'
        }`}
      >
        <div className="flex items-center justify-between mb-2 relative z-10">
          <div className="flex items-center gap-3">
            <div 
              className={`p-2.5 rounded-xl transition-all duration-300 ease-out ${
                isHovered || isCycleActive
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                  : 'bg-sky-100 text-sky-700'
              }`}
            >
              <IconComp className="w-5 h-5" />
            </div>
            <span className="text-sm sm:text-base font-extrabold text-slate-900 font-heading tracking-wide uppercase">
              {mod.name}
            </span>
          </div>

          {/* Operational Live Status Chip */}
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border font-mono tracking-wide transition-all duration-300 flex items-center gap-1.5 ${
            isCycleActive 
              ? 'bg-sky-600 text-white border-sky-600 shadow-xs' 
              : isHovered
              ? 'bg-sky-100 text-sky-800 border-sky-300'
              : 'bg-sky-50 text-sky-700 border-sky-200/60'
          }`}>
            {isCycleActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />}
            <span>{isCycleActive ? currentEvent.chip : 'CONNECTED'}</span>
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-600 block pl-11 relative z-10">
          {mod.benefit}
        </span>
      </div>
    );
  };

  const modMap = Object.fromEntries(modules.map(m => [m.id, m]));

  return (
    <section id="platform" className="py-20 md:py-24 bg-slate-50 relative overflow-hidden">
      
      {/* Background Soft Atmospheric Glow & Subtle Grid Texture (5% opacity) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[650px] bg-sky-400/10 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER MATCHING USER SPECIFICATIONS */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100/90 border border-sky-200 text-sky-800 text-xs font-extrabold uppercase tracking-wider mb-4 shadow-2xs">
            <Activity className="w-3.5 h-3.5 text-sky-600" />
            <span>REAL-TIME OPERATIONS COMMAND</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-slate-900 tracking-tight leading-[1.2] pb-2.5 mb-4 font-heading h-auto overflow-visible">
            See What’s Happening.{' '}
            <span className="gradient-text-sky block sm:inline mt-1 sm:mt-0 pb-1 inline-block">As It Happens.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Give property teams real-time visibility into guest requests, housekeeping status, food orders and daily operational performance.
          </p>
        </div>

        {/* REAL HOTEL OPERATIONS ECOSYSTEM CANVAS */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.08)] mb-8 relative backdrop-blur-2xl overflow-hidden">
          
          {/* Extremely Subtle Curved Connector Lines (1px thin, 10% opacity) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
              {modules.map((mod) => {
                const isCycleActive = currentEvent.id === mod.id;
                const isHovered = hoveredModule === mod.id;

                const strokeOpacity = isCycleActive || isHovered ? 0.45 : 0.10;
                const strokeColor = isCycleActive || isHovered ? '#0284C7' : '#CBD5E1';
                const pathD = `M 50 44 Q ${mod.curveControl.cx} ${mod.curveControl.y} ${mod.lineCoords.x} ${mod.lineCoords.y}`;

                return (
                  <path
                    key={mod.id}
                    d={pathD}
                    stroke={strokeColor}
                    strokeWidth={isCycleActive ? "1.8" : "1.0"}
                    strokeOpacity={strokeOpacity}
                    strokeDasharray={isCycleActive ? "none" : "3 3"}
                    fill="none"
                    className="transition-all duration-300 ease-out"
                  />
                );
              })}
            </svg>
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-center relative z-10">
            
            {/* ROW 1 */}
            {renderModuleCard(modMap['frontdesk'])}
            {renderModuleCard(modMap['guests'])}

            {/* ROW 2 */}
            {renderModuleCard(modMap['rooms'])}

            {/* CENTER HERO PMS HUB (PRIMARY PLATFORM CORE) */}
            <div className="md:col-span-2 lg:col-span-4 relative group my-3 lg:my-0 select-none animate-float-subtle">
              <div className="absolute -inset-6 bg-gradient-to-tr from-sky-400/20 via-cyan-400/20 to-indigo-500/20 rounded-3xl blur-3xl opacity-60 pointer-events-none" />

              <div className="relative bg-gradient-to-br from-slate-900 via-[#0B132B] to-slate-950 text-white p-7 sm:p-8 rounded-2xl border-2 border-sky-500/50 text-center min-h-[225px] flex flex-col items-center justify-center shadow-[0_30px_80px_rgba(37,99,235,0.20)]">
                {/* Active Live Status Dot */}
                <span className="absolute top-3.5 right-3.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 via-sky-400 to-cyan-400 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-sky-500/30">
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-black text-white font-heading tracking-tight mb-1 flex items-center justify-center gap-2">
                  <span>TripGZIO</span>
                  <span className="text-sky-400">PMS</span>
                </h3>
                
                <p className="text-xs sm:text-sm text-sky-200 font-semibold mb-3">Your Property. One Connected View.</p>
                
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-[11px] font-extrabold text-sky-300 font-mono uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>● CENTRAL OPERATIONAL HUB</span>
                </div>
              </div>
            </div>

            {renderModuleCard(modMap['housekeeping'])}

            {/* ROW 3 */}
            {renderModuleCard(modMap['billing'])}
            {renderModuleCard(modMap['kitchen'])}

            {/* ROW 4 */}
            {renderModuleCard(modMap['analytics'])}
            {renderModuleCard(modMap['smarttv'])}
          </div>
        </div>

        {/* LIVE HOTEL OPERATIONS ACTIVITY STREAM (CONTINUOUSLY ROTATING REAL-TIME EVENTS) */}
        <div className="bg-[#0F172A] text-white rounded-2xl p-5 border border-slate-800 shadow-xl relative z-10 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider flex-shrink-0">
                LIVE OPERATIONS STREAM:
              </span>
              <span className="text-xs sm:text-sm font-sans font-medium text-slate-200 transition-all duration-300 leading-snug">
                {currentEvent.streamText}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[11px] bg-slate-800 text-sky-300 px-3 py-1 rounded-full border border-slate-700 font-mono font-bold">
                Synced to {currentEvent.deptName}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
