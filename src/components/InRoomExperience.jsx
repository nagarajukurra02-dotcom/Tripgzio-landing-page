import React from 'react';
import { Tv, Sparkles, Film, Utensils, BedDouble, HelpCircle, Star, Receipt, Settings, CheckCircle2 } from 'lucide-react';
import TVMockup from './TVMockup';
import TVCustomization from './TVCustomization';

export default function InRoomExperience() {
  const tvCapabilities = [
    'Streaming Apps', 'Live TV Channels', 'Cast & Mirror Screen',
    'In-Room Dining', 'Front Desk Requests', 'Housekeeping Requests',
    'Hotel Directory', 'Guest Feedback', 'Rate Your Stay',
    'Express Checkout & Bills', 'TV Settings', 'Announcements',
    'Content Controls', 'Device Health'
  ];

  return (
    <section id="in-room" className="py-24 bg-[#F8FAFC] border-b border-slate-200/80 relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Tv className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>SMART IN-ROOM TV EXPERIENCE — KEY DIFFERENTIATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4 font-heading">
            Turn Every Room Screen{' '}
            <span className="gradient-text-sky block mt-1">Into a Guest Experience.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Bring entertainment, hotel information and guest service requests directly to the in-room TV experience — fully connected to TripGZIO PMS.
          </p>
        </div>

        {/* TV Interactive Screen Visualizer */}
        <div className="mb-20">
          <TVMockup />
        </div>

        {/* TV Capabilities Badges Grid */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl mb-20 backdrop-blur-2xl">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-6 text-center">
            COMPLETE IN-ROOM TV FUNCTIONALITY
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {tvCapabilities.map((cap, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-slate-50 text-sky-800 font-bold text-xs border border-slate-200/80 flex items-center gap-1.5 shadow-xs hover:border-sky-300 transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                {cap}
              </span>
            ))}
          </div>
        </div>

        {/* TV Branding Customization Section */}
        <TVCustomization />

      </div>
    </section>
  );
}


