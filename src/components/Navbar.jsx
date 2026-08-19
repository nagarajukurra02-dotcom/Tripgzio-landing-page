import React, { useState, useEffect } from 'react';
import { 
  Building2, Sparkles, ChevronDown, Menu, X, 
  BedDouble, UserCheck, Utensils, Receipt, Building, Sliders, Tv, BarChart3, HeartHandshake, ShieldCheck
} from 'lucide-react';
import TripGZIOBrandLogo from './TripGZIOBrandLogo';

export default function Navbar({ onOpenDemo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const platformDropdownItems = [
    { title: 'Property Management (PMS)', desc: 'Core operational command center', icon: Building2, href: '#platform' },
    { title: 'Portfolio Management', desc: 'Centralized multi-property view', icon: Building, href: '#platform' },
    { title: 'Property Level Controls', desc: 'Tailored capability configuration', icon: Sliders, href: '#platform' },
    { title: 'Open Integrations', desc: 'Webhooks & system connectivity', icon: ShieldCheck, href: '#platform' },
  ];

  const operationsDropdownItems = [
    { title: 'Front Desk & Rates', desc: 'Reservations, rate plans & EOD audit', icon: UserCheck, href: '#operations' },
    { title: 'Housekeeping Kanban', desc: 'Real-time room status & maid tasking', icon: BedDouble, href: '#operations' },
    { title: 'Kitchen Display (KDS)', desc: 'In-room food order fulfillment', icon: Utensils, href: '#operations' },
    { title: 'City Ledger Corporate', desc: 'Company credit balances & aging', icon: Receipt, href: '#operations' },
  ];

  const guestExperienceDropdownItems = [
    { title: 'Guest Profiles & CRM', desc: 'VIP tier recognition & stay history', icon: HeartHandshake, href: '#guest-experience' },
    { title: 'Smart In-Room TV', desc: 'Guest room TV app & streaming', icon: Tv, href: '#in-room' },
    { title: 'TV Customization', desc: 'Hotel-branded guest TV screens', icon: Sparkles, href: '#in-room' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-3'
          : 'bg-white/60 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <TripGZIOBrandLogo className="h-10 sm:h-11" />
          </a>

          {/* Desktop Navigation Links with Interactive Dropdowns */}
          <nav className="hidden lg:flex items-center gap-6">
            
            {/* Dropdown 1: Platform */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('platform')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 cursor-pointer transition-colors font-sans">
                <span>Platform</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'platform' ? 'rotate-180 text-sky-600' : 'text-slate-400'}`} />
              </button>

              {activeDropdown === 'platform' && (
                <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white/98 backdrop-blur-2xl rounded-2xl p-3 border border-slate-200/90 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100">
                    {platformDropdownItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={idx}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50 border border-transparent transition-all group"
                        >
                          <div className="p-2 rounded-lg bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 group-hover:text-sky-600 block font-heading">
                              {item.title}
                            </span>
                            <span className="text-[11px] text-slate-500 block leading-tight">
                              {item.desc}
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown 2: Operations */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('operations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 cursor-pointer transition-colors font-sans">
                <span>Operations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'operations' ? 'rotate-180 text-sky-600' : 'text-slate-400'}`} />
              </button>

              {activeDropdown === 'operations' && (
                <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white/98 backdrop-blur-2xl rounded-2xl p-3 border border-slate-200/90 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100">
                    {operationsDropdownItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={idx}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50 border border-transparent transition-all group"
                        >
                          <div className="p-2 rounded-lg bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 group-hover:text-sky-600 block font-heading">
                              {item.title}
                            </span>
                            <span className="text-[11px] text-slate-500 block leading-tight">
                              {item.desc}
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown 3: Guest Experience */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('guest')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 cursor-pointer transition-colors font-sans">
                <span>Guest Experience</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'guest' ? 'rotate-180 text-sky-600' : 'text-slate-400'}`} />
              </button>

              {activeDropdown === 'guest' && (
                <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-white/98 backdrop-blur-2xl rounded-2xl p-3 border border-slate-200/90 shadow-2xl shadow-slate-900/10 ring-1 ring-slate-100">
                    {guestExperienceDropdownItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={idx}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-sky-50 border border-transparent transition-all group"
                        >
                          <div className="p-2 rounded-lg bg-sky-100 text-sky-700 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 group-hover:text-sky-600 block font-heading">
                              {item.title}
                            </span>
                            <span className="text-[11px] text-slate-500 block leading-tight">
                              {item.desc}
                            </span>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Direct Links with SMART TV Differentiator Badge */}
            <a href="#in-room" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 transition-colors group">
              <span>In-Room TV</span>
              <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-sky-100 text-sky-800 border border-sky-200 uppercase tracking-wider font-mono group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 transition-colors">SMART TV</span>
            </a>
            <a href="#analytics" className="text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 transition-colors">
              Analytics
            </a>
            <a href="#why-tripgzio" className="text-sm font-semibold text-slate-700 hover:text-sky-600 py-2 transition-colors">
              Why TripGZIO
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenDemo}
              className="text-sm font-semibold text-slate-700 hover:text-sky-600 px-4 py-2 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 px-5 py-2.5 rounded-xl shadow-md shadow-sky-500/20 hover:shadow-lg hover:shadow-sky-500/30 transition-colors transition-shadow transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer font-heading"
            >
              <Sparkles className="w-4 h-4 text-white" />
              Book a Demo
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-slate-200 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              Platform Features
            </a>
            <a href="#operations" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              Property Operations
            </a>
            <a href="#guest-experience" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              Guest Experience & CRM
            </a>
            <a href="#in-room" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              <span>Smart In-Room TV</span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200 font-mono uppercase">SMART TV</span>
            </a>
            <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              Analytics & Telemetry
            </a>
            <a href="#why-tripgzio" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-slate-800 py-2 border-b border-slate-100">
              Why TripGZIO
            </a>
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenDemo(); }}
                className="w-full text-center text-sm font-semibold text-slate-700 py-2.5 border border-slate-200 rounded-xl bg-slate-50"
              >
                Sign In
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenDemo(); }}
                className="w-full text-center text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-cyan-500 py-2.5 rounded-xl shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}



