import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ValueStrip from './components/ValueStrip';
import ProductOverviewEcosystem from './components/ProductOverviewEcosystem';
import OrganizationOverview from './components/OrganizationOverview';
import PropertyLevelControl from './components/PropertyLevelControl';
import PropertyOperations from './components/PropertyOperations';
import FrontDeskJourney from './components/FrontDeskJourney';
import GuestExperience from './components/GuestExperience';
import HousekeepingBoard from './components/HousekeepingBoard';
import KitchenOrderFlow from './components/KitchenOrderFlow';
import CityLedger from './components/CityLedger';
import InRoomExperience from './components/InRoomExperience';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import DeviceHealth from './components/DeviceHealth';
import IntegrationSection from './components/IntegrationSection';
import SupportFlow from './components/SupportFlow';
import HospitalityJourney from './components/HospitalityJourney';
import WhyTripGZIO from './components/WhyTripGZIO';
import ComparisonSection from './components/ComparisonSection';
import DemoCTA from './components/DemoCTA';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleOpenDemo = () => {
    setIsDemoModalOpen(true);
  };

  const handleCloseDemo = () => {
    setIsDemoModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased overflow-x-hidden selection:bg-sky-500/20 selection:text-sky-900 relative">
      {/* Background Ambient Light Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-sky-400/10 rounded-full blur-[140px]" />
        <div className="absolute top-[30%] -left-40 w-[600px] h-[600px] bg-cyan-400/10 rounded-full blur-[160px]" />
        <div className="absolute top-[65%] -right-40 w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <Navbar onOpenDemo={handleOpenDemo} />

        {/* Hero Section */}
        <HeroSection onOpenDemo={handleOpenDemo} />

        {/* Trust / Value Bar */}
        <ValueStrip />

        {/* Product Overview Architecture Ecosystem */}
        <ProductOverviewEcosystem />

        {/* Organization Admin / Multi-Property Management */}
        <OrganizationOverview />

        {/* Property-Level Control & Feature Toggles */}
        <PropertyLevelControl />

        {/* Real-time Property Operations & SLA */}
        <PropertyOperations />

        {/* Front Desk Operations & Guest Journey */}
        <FrontDeskJourney />

        {/* Guest Experience CRM & VIP Tiers */}
        <GuestExperience />

        {/* Interactive Housekeeping Board */}
        <HousekeepingBoard />

        {/* Kitchen Display & In-Room Dining */}
        <KitchenOrderFlow />

        {/* City Ledger Corporate Accounts */}
        <CityLedger />

        {/* Smart In-Room TV Guest Experience & Branding */}
        <InRoomExperience />

        {/* Analytics & SLA Telemetry */}
        <AnalyticsDashboard />

        {/* Device Health Monitoring */}
        <DeviceHealth />

        {/* Connected Integration Ecosystem */}
        <IntegrationSection />

        {/* Operational Support Escalation */}
        <SupportFlow />

        {/* Complete 10-Step Connected Hospitality Timeline */}
        <HospitalityJourney />

        {/* Why TripGZIO Value Cards */}
        <WhyTripGZIO />

        {/* Disconnected vs Connected Comparison */}
        <ComparisonSection />

        {/* Final Call to Action */}
        <DemoCTA onOpenDemo={handleOpenDemo} />

        {/* Footer */}
        <Footer onOpenDemo={handleOpenDemo} />

        {/* Demo Booking Modal */}
        <DemoModal isOpen={isDemoModalOpen} onClose={handleCloseDemo} />
      </div>
    </div>
  );
}
