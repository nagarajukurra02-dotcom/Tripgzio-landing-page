import React from 'react';
import { Tv, CheckCircle2, AlertTriangle, XCircle, Wifi } from 'lucide-react';

export default function DeviceHealth() {
  const devices = [
    { room: 'Room 502', name: 'Smart TV — Screen #502', status: 'Online', ip: '192.168.1.102', color: 'border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-500' },
    { room: 'Room 304', name: 'Smart TV — Screen #304', status: 'Online', ip: '192.168.1.88', color: 'border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-500' },
    { room: 'Room 210', name: 'Smart TV — Screen #210', status: 'Attention', ip: '192.168.1.42', color: 'border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
    { room: 'Room 105', name: 'Smart TV — Screen #105', status: 'Offline', ip: '192.168.1.12', color: 'border-slate-200 bg-slate-50 text-slate-600', dot: 'bg-slate-400' },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Tv className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>HARDWARE & DEVICE TELEMETRY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Know Your Connected Experience Is Running.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Monitor in-room TVs, media boxes, and connected guest screens in real time to resolve connectivity issues before guests notice.
          </p>
        </div>

        {/* Device Status Bar */}
        <div className="bg-slate-50/70 rounded-3xl p-6 border border-slate-200/90 shadow-xl mb-8 backdrop-blur-2xl">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200/80">
            <h3 className="font-bold text-slate-900 text-lg font-heading">In-Room Device Telemetry</h3>
            <span className="text-[10px] font-bold tracking-wider px-3 py-1 rounded-full bg-sky-100 text-sky-800 border border-sky-200 uppercase">
              DEVICE MATRIX
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center mb-6">
            <div className="p-4 bg-white rounded-2xl border border-emerald-200 shadow-xs">
              <span className="text-xs font-bold text-emerald-700 uppercase block">Online</span>
              <span className="text-3xl font-extrabold text-slate-900 font-heading">94</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-amber-200 shadow-xs">
              <span className="text-xs font-bold text-amber-700 uppercase block">Attention</span>
              <span className="text-3xl font-extrabold text-amber-600 font-heading">3</span>
            </div>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-500 uppercase block">Offline</span>
              <span className="text-3xl font-extrabold text-slate-700 font-heading">1</span>
            </div>
          </div>

          {/* Sample Device List Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {devices.map((dev, idx) => (
              <div key={idx} className={`p-3.5 rounded-xl border ${dev.color}`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-900">{dev.room}</span>
                  <span className="flex items-center gap-1 font-bold">
                    <span className={`w-2 h-2 rounded-full ${dev.dot}`} /> {dev.status}
                  </span>
                </div>
                <span className="text-slate-700 block font-mono text-[11px]">{dev.name}</span>
                <span className="text-slate-500 block font-mono text-[10px] mt-1">IP: {dev.ip}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}


