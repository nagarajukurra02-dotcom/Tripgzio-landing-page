import { useState, useCallback } from 'react';
import { ENV } from '../config/env';

type TabId = 'tabFrontDesk' | 'tabTVCast' | 'tabHousekeeping' | 'tabPOS' | 'tabBooking';

interface TabBadge {
  title: string;
  value: string;
  icon: string;
  class: string;
}

interface TabContent {
  id: TabId;
  title: string;
  icon: string;
  heading: string;
  description: string;
  bullets: string[];
  buttonText: string;
  buttonLink: string;
  image: string;
  imageAlt: string;
  urlBar: string;
  badges: TabBadge[];
}

const tabs: TabContent[] = [
    {
      id: 'tabFrontDesk',
      title: 'Front Desk',
      icon: 'fas fa-desktop',
      heading: 'Smart Reservation Grid & Front Desk Hub',
      description: "TripGzio's cloud front desk simplifies daily hotel management. Instantly monitor room availability on an intuitive interactive grid, process frictionless guest check-ins, record reservations, manage room blocks, and track real-time folios from one unified interface.",
      bullets: [
        'Visual room matrix & quick check-in workflow',
        'Group reservation management & split billing',
        'Instant guest check-in & checkout tracking',
        'Unified guest profile & loyalty history'
      ],
      buttonText: 'Start Front Desk Trial',
      buttonLink: '#demo-form',
      image: '/images/pms_tv_combined_dashboard.png',
      imageAlt: 'TripGzio Front Desk PMS Display',
      urlBar: 'pms.tripgzio.com/frontdesk',
      badges: [
        { title: 'Front Desk Sync', value: 'Room 102 Checked In', icon: 'fas fa-check-circle', class: 'badge-tl' },
        { title: 'Occupancy Rate', value: '88% Occupied today', icon: 'fas fa-chart-line', class: 'badge-br' }
      ]
    },
    {
      id: 'tabTVCast',
      title: 'TripGzio TV',
      icon: 'fas fa-tv',
      heading: 'In-Room Smart Media Companion',
      description: 'Surprise guests with a personalized TV welcome screen the moment they enter their room. Fully synchronized with our PMS, TripGzio TV enables guests to cast personal media streams, order dining, review room charges, and request express checkout right from their screen.',
      bullets: [
        'Secure guest casting (Zero password leaks)',
        'Interactive in-room dining menu',
        'Live room folio inspection',
        'Express remote checkout & email receipt'
      ],
      buttonText: 'Launch Smart TV App',
      buttonLink: ENV.TV_APP_URL,
      image: '/images/guest_room_tv_cast.png',
      imageAlt: 'TripGzio TV Room Setup',
      urlBar: 'tv.tripgzio.com/?room=204',
      badges: [
        { title: 'Media Stream', value: 'Phone -> Room TV', icon: 'fas fa-mobile-alt', class: 'badge-tl' },
        { title: 'Smart Sync', value: 'Live folio connected', icon: 'fas fa-sync-alt', class: 'badge-br' }
      ]
    },
    {
      id: 'tabHousekeeping',
      title: 'Housekeeping',
      icon: 'fas fa-broom',
      heading: 'Real-Time Housekeeping Dispatch & Room Turnover',
      description: 'Accelerate room readiness with automated housekeeping boards. Front desk status changes (checkout, dirty, inspection) sync instantly to housekeeping staff on mobile and tablets, slashing guest check-in wait times by up to 40%.',
      bullets: [
        'Live room turnover tracking (Dirty -> Clean -> Inspected)',
        'Staff task assignment & priority alerts',
        'Maintenance defect logging with photo capture',
        'Instant mobile sync for floor staff'
      ],
      buttonText: 'View Housekeeping App',
      buttonLink: '#demo-form',
      image: '/images/housekeeping_dashboard.png',
      imageAlt: 'TripGzio Housekeeping Operations',
      urlBar: 'pms.tripgzio.com/housekeeping',
      badges: [
        { title: 'Turnover Speed', value: '38% Faster room prep', icon: 'fas fa-bolt', class: 'badge-tl' },
        { title: 'Room Status', value: 'Room 201 Inspected', icon: 'fas fa-check-double', class: 'badge-br' }
      ]
    },
    {
      id: 'tabPOS',
      title: 'POS & Dining',
      icon: 'fas fa-cash-register',
      heading: 'Unified Point of Sale & In-Room Dining Routing',
      description: 'Deliver seamless guest charging across all property revenue centers. Food & beverage orders, room service, minibar items, and spa services automatically route and post directly to the guest’s central PMS room folio with dynamic tax itemization.',
      bullets: [
        'Seamless room folio bill posting',
        'Interactive digital in-room TV dining menu',
        'Split folio billing & corporate invoices',
        'Automated tax breakdown & guest receipts'
      ],
      buttonText: 'Discover POS Modules',
      buttonLink: '#demo-form',
      image: '/images/pos_billing_dashboard.png',
      imageAlt: 'TripGzio POS integration',
      urlBar: 'pms.tripgzio.com/pos-billing',
      badges: [
        { title: 'Instant Folio Charge', value: 'Order #88192 Posted', icon: 'fas fa-receipt', class: 'badge-tl' },
        { title: 'POS Accuracy', value: 'Zero lost bills', icon: 'fas fa-shield-alt', class: 'badge-br' }
      ]
    },
    {
      id: 'tabBooking',
      title: 'Direct Booking',
      icon: 'fas fa-calendar-check',
      heading: 'Commission-Free Direct Booking Engine',
      description: 'Convert landing page visitors into high-yield direct hotel bookings. TripGzio’s booking engine integrates smoothly with our cloud PMS, syncing live rates, room availability, and promo codes across desktop, tablet, and mobile devices.',
      bullets: [
        'Real-time rate & calendar inventory sync',
        'Dynamic package deals & promo codes',
        'Integrated credit card tokenization & deposits',
        'Mobile-optimized direct booking conversion'
      ],
      buttonText: 'Integrate Booking Engine',
      buttonLink: '#demo-form',
      image: '/images/booking_engine_interface.png',
      imageAlt: 'TripGzio Web Booking Engine',
      urlBar: 'pms.tripgzio.com/booking-engine',
      badges: [
        { title: 'Direct Bookings', value: '+35% Direct Revenue', icon: 'fas fa-chart-line', class: 'badge-tl' },
        { title: 'Zero OTA Fees', value: '100% Commission-free', icon: 'fas fa-percentage', class: 'badge-br' }
      ]
    }
];

interface FeatureTabsProps {
  onOpenTrialModal?: () => void;
}

export default function FeatureTabs({ onOpenTrialModal }: FeatureTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleTabClick = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleButtonAction = (e: React.MouseEvent, link: string) => {
    if (!link.startsWith('http')) {
      e.preventDefault();
      if (onOpenTrialModal) {
        onOpenTrialModal();
      } else {
        window.dispatchEvent(new CustomEvent('open-free-trial-modal'));
      }
    }
  };

  const activeTab = tabs[activeIndex];

  return (
    <section className="section section-light" id="features">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center">
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '9999px',
            background: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(37, 99, 235, 0.2)',
            color: '#2563eb',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1rem'
          }}>
            <i className="fas fa-layer-group"></i> Comprehensive Hotel Management Software
          </div>
          <h2 className="section-title">One Unified Hotel Cloud PMS Application</h2>
          <p className="section-subtitle max-w-xl">
            TripGzio connects every hotel department into a responsive, real-time operating ecosystem designed for efficiency, higher RevPAR, and memorable guest stays.
          </p>
        </div>

        {/* Tab Buttons Navigation */}
        <div className="tabs-nav-container">
          <div className="tabs-nav" id="featuresTabsNav" role="tablist">
            {tabs.map((tab, idx) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeIndex === idx}
                aria-controls={`panel-${tab.id}`}
                id={`tab-btn-${tab.id}`}
                className={`tab-btn ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => handleTabClick(idx)}
              >
                <i className={tab.icon}></i> {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tab Panel Content */}
        <div className="tab-pane-container" id="featuresTabPanels">
          <div
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-btn-${activeTab.id}`}
            className="tab-panel active"
          >
            <div className="tab-panel-grid">
              {/* Left Column: Tab Info & Bullets */}
              <div className="tab-panel-info">
                <h3>{activeTab.heading}</h3>
                <p>{activeTab.description}</p>
                <ul className="tab-bullets">
                  {activeTab.bullets.map((bullet, i) => (
                    <li key={i}>
                      <i className="fas fa-check-circle"></i> {bullet}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href={activeTab.buttonLink} 
                  className="btn btn-primary"
                  target={activeTab.buttonLink.startsWith('http') ? '_blank' : undefined}
                  rel={activeTab.buttonLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleButtonAction(e, activeTab.buttonLink)}
                  style={{ cursor: 'pointer' }}
                >
                  {activeTab.buttonText}
                  {activeTab.buttonLink.startsWith('http') && (
                    <i className="fas fa-external-link-alt" style={{ marginLeft: '8px', fontSize: '0.85rem' }}></i>
                  )}
                </a>
              </div>

              {/* Right Column: Interactive Browser-Style Mockup Frame */}
              <div className="tab-panel-media">
                <div className="browser-mockup">
                  <div className="browser-header">
                    <div className="browser-dots">
                      <span className="dot dot-red"></span>
                      <span className="dot dot-yellow"></span>
                      <span className="dot dot-green"></span>
                    </div>
                    <div className="browser-address">
                      <i className="fas fa-lock" style={{ fontSize: '0.55rem', marginRight: '4px', color: '#10b981' }}></i>
                      {activeTab.urlBar}
                    </div>
                  </div>
                  <div className="browser-content">
                    {activeTab.buttonLink.startsWith('http') ? (
                      <a 
                        href={activeTab.buttonLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        style={{ display: 'block', cursor: 'pointer' }}
                        title="Click to launch Smart TV App"
                      >
                        <img
                          src={activeTab.image}
                          alt={activeTab.imageAlt}
                          className="tab-panel-img"
                        />
                      </a>
                    ) : (
                      <img
                        src={activeTab.image}
                        alt={activeTab.imageAlt}
                        className="tab-panel-img"
                        onClick={(e) => handleButtonAction(e, activeTab.buttonLink)}
                        style={{ cursor: 'pointer' }}
                      />
                    )}
                  </div>
                </div>

                {/* Floating Metric Badges */}
                {activeTab.badges.map((badge, bIdx) => (
                  <div key={bIdx} className={`metric-badge ${badge.class}`}>
                    <div className="metric-badge-icon">
                      <i className={badge.icon}></i>
                    </div>
                    <div className="metric-badge-text">
                      <strong>{badge.title}</strong>
                      <span>{badge.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
