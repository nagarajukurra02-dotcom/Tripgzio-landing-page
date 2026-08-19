import React, { useState } from 'react';
import { X, CheckCircle2, Building2, Sparkles, Send } from 'lucide-react';

export default function DemoModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyName: '',
    propertyType: 'Mid-range Hotel',
    roomCount: '50-100 Rooms',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200/90 shadow-2xl relative overflow-hidden text-slate-900 backdrop-blur-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/10">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-heading">Demo Request Received!</h3>
            <p className="text-sm text-slate-600 max-w-xs mx-auto">
              Thank you, <span className="font-semibold text-sky-700">{formData.name || 'Valued Partner'}</span>. Our hospitality product specialist will contact you shortly to schedule your personalized live demo.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2 text-sky-700">
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span className="text-xs font-bold uppercase tracking-wider">REQUEST A PERSONALIZED DEMO</span>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 font-heading mb-1">
              See TripGZIO PMS in Action
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Experience how our connected hospitality platform unifies property operations and in-room TV experiences.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900 placeholder-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="gm@hotel.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 mb-1">Property Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Royal Palms Resort"
                    value={formData.propertyName}
                    onChange={(e) => setFormData({ ...formData, propertyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 mb-1">Property Type</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900"
                  >
                    <option>Mid-range Hotel</option>
                    <option>Resort Property</option>
                    <option>Independent Hotel</option>
                    <option>Hotel Group / Chain</option>
                    <option>Luxury Suites</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Total Rooms</label>
                <select
                  value={formData.roomCount}
                  onChange={(e) => setFormData({ ...formData, roomCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none text-slate-900"
                >
                  <option>Under 30 Rooms</option>
                  <option>30-50 Rooms</option>
                  <option>50-100 Rooms</option>
                  <option>100-250 Rooms</option>
                  <option>250+ Rooms</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white font-bold text-sm shadow-lg shadow-sky-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Send className="w-4 h-4 text-white" />
                <span>Submit Demo Request</span>
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}


