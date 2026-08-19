import React from 'react';
import { Building2 } from 'lucide-react';
import TripGZIOBrandLogo from './TripGZIOBrandLogo';

export default function Footer({ onOpenDemo }) {
  return (
    <footer className="bg-slate-50 text-slate-600 py-16 border-t border-slate-200/90 text-sm relative overflow-hidden">
      
      {/* Glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-48 bg-sky-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <TripGZIOBrandLogo className="h-10" />
            </a>

            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Connected technology for modern hospitality. Unifying property operations, staff workflows, and smart in-room guest experiences across hotels and resorts.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenDemo}
                className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 cursor-pointer transition-colors"
              >
                Request a Product Showcase Demo →
              </button>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              PLATFORM
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><a href="#platform" className="hover:text-sky-700 transition-colors">Property Management (PMS)</a></li>
              <li><a href="#guest-experience" className="hover:text-sky-700 transition-colors">Guest Experience CRM</a></li>
              <li><a href="#in-room" className="hover:text-sky-700 transition-colors">In-Room Smart TV</a></li>
              <li><a href="#analytics" className="hover:text-sky-700 transition-colors">Operational Analytics</a></li>
            </ul>
          </div>

          {/* Column 2: Operations */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              OPERATIONS
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><a href="#operations" className="hover:text-sky-700 transition-colors">Front Desk & Check-in</a></li>
              <li><a href="#operations" className="hover:text-sky-700 transition-colors">Housekeeping Kanban</a></li>
              <li><a href="#operations" className="hover:text-sky-700 transition-colors">Kitchen Display (KDS)</a></li>
              <li><a href="#operations" className="hover:text-sky-700 transition-colors">Corporate City Ledger</a></li>
            </ul>
          </div>

          {/* Column 3: Company & Legal */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-4 font-heading">
              COMPANY & LEGAL
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li><button onClick={onOpenDemo} className="hover:text-sky-700 transition-colors cursor-pointer">About TripGZIO</button></li>
              <li><button onClick={onOpenDemo} className="hover:text-sky-700 transition-colors cursor-pointer">Contact Team</button></li>
              <li><button onClick={onOpenDemo} className="hover:text-sky-700 transition-colors cursor-pointer">24/7 Support</button></li>
              <li><a href="#" className="hover:text-sky-700 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-sky-700 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Copyright Footer Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TripGZIO Hospitality Solutions. All rights reserved.</span>
          <span className="text-[11px] font-mono text-slate-400">Sample demonstration data used for marketing preview.</span>
        </div>

      </div>
    </footer>
  );
}


