import { useEffect, useState, useCallback } from 'react';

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
      heading: 'Centralized Hotel Front Desk',
      description: "TripGzio's cloud front desk simplifies daily hotel operations. Instantly check guest availability on a visual room grid, manage walk-in check-ins, record reservations, block out maintenance rooms, and access check-out status from one easy-to-use interface.",
      bullets: [
        'Drag-and-drop room allocator',
        'Group reservations & split bills',
        'Real-time check-in/out console',
        'Integrated guest profile profiles'
      ],
      buttonText: 'Start Front Desk Free Trial',
      buttonLink: '#demo-form',
      image: '/images/pms_tv_combined_dashboard.png',
      imageAlt: 'TripGzio Front Desk PMS Display',
      urlBar: 'pms.tripgzio.com/frontdesk',
      badges: [
        { title: 'Booking Alert', value: 'Room 102 Checked In', icon: 'fas fa-check-circle', class: 'badge-tl' },
        { title: 'Room Occupancy', value: '88% Occupied today', icon: 'fas fa-chart-line', class: 'badge-br' }
      ]
    },
    {
      id: 'tabTVCast',
      title: 'TripGzio TV',
      icon: 'fas fa-tv',
      heading: 'In-Room Guest TV Companion',
      description: 'Delight guests with a personalized TV welcome screen the second they open their room door. Integrated with our PMS, TripGzio TV lets guests safely cast Netflix or YouTube, order meals, view room charges, and request check-out directly from their bedroom screen.',
      bullets: [
        'Secure casting (No password leak)',
        'Digital room service menu',
        'Real-time room folio on screen',
        'Express checkout from TV remote'
      ],
      buttonText: 'Explore TV Features',
      buttonLink: '#tv-spotlight',
      image: '/images/guest_room_tv_cast.png',
      imageAlt: 'TripGzio TV Room Setup',
      urlBar: 'tv.tripgzio.com/?room=204',
      badges: [
        { title: 'Active Cast', value: 'Phone -> Room TV', icon: 'fas fa-mobile-alt', class: 'badge-tl' },
        { title: 'Smart Sync', value: 'Live folio connected', icon: 'fas fa-sync-alt', class: 'badge-br' }
      ]
    },
    {
      id: 'tabHousekeeping',
      title: 'Housekeeping',
      icon: 'fas fa-broom',
      heading: 'Automated Housekeeping Management',
      description: 'Streamline room cleaning schedules and staff assignments. When a room is marked clean by your team on their mobile companion app, the PMS and Front Desk grid update instantly, allowing immediate check-in for arriving guests and setting welcome screens active.',
      bullets: [
        'Real-time room cleaning status',
        'Housekeeper assignment & scheduling',
        'Discrepancy & maintenance reports',
        'Mobile updates from housekeeper staff'
      ],
      buttonText: 'See Housekeeping Console',
      buttonLink: '#demo-form',
      image: '/images/housekeeping_dashboard.png',
      imageAlt: 'TripGzio Housekeeping Operations',
      urlBar: 'housekeeping.tripgzio.com/schedule',
      badges: [
        { title: 'Staff Alert', value: 'Room 304 marked CLEAN', icon: 'fas fa-broom', class: 'badge-tl' },
        { title: 'Auto Refresh', value: 'Front desk desk synced', icon: 'fas fa-check-circle', class: 'badge-br' }
      ]
    },
    {
      id: 'tabPOS',
      title: 'Point of Sale',
      icon: 'fas fa-utensils',
      heading: 'Point of Sale (POS) Folio Routing',
      description: 'Coordinate all revenue-generating outlets across your property. Whether a guest is ordering F&B at the hotel restaurant, booking a session at the spa, or setting up a tour package, post charges instantly and securely straight to their primary room bill folio.',
      bullets: [
        'Unlimited POS outlets setup',
        'Direct guest room folio routing',
        'Restaurant tables & orders layout',
        'Detailed sales & tax invoicing'
      ],
      buttonText: 'Discover POS Modules',
      buttonLink: '#demo-form',
      image: '/images/pos_billing_dashboard.png',
      imageAlt: 'TripGzio POS integration',
      urlBar: 'pos.tripgzio.com/billing',
      badges: [
        { title: 'Folio Routed', value: 'Restaurant -> Room 302', icon: 'fas fa-receipt', class: 'badge-tl' },
        { title: 'Revenue Hub', value: '+$1,420 POS Sales', icon: 'fas fa-dollar-sign', class: 'badge-br' }
      ]
    },
    {
      id: 'tabBooking',
      title: 'Booking Engine',
      icon: 'fas fa-globe',
      heading: 'Direct Web Booking Engine',
      description: 'Eliminate OTA commissions and drive direct bookings on your website. The Booking Engine updates room availability and rates in real-time, processes credit cards securely, supports multi-currencies, and automatically syncs reservations into the PMS grid.',
      bullets: [
        'Real-time inventory & rates sync',
        'Multi-language & currencies support',
        'Integrated promo codes engine',
        'Mobile-optimized booking steps'
      ],
      buttonText: 'Integrate Web Engine',
      buttonLink: '#demo-form',
      image: '/images/booking_engine_interface.png',
      imageAlt: 'TripGzio Web Booking Engine',
      urlBar: 'book.kokotel-hotels.com/search',
      badges: [
        { title: 'Direct Booking', value: 'New booking from Web', icon: 'fas fa-globe', class: 'badge-tl' },
        { title: 'Saving Alert', value: 'Saved $45 OTA fee', icon: 'fas fa-shield-alt', class: 'badge-br' }
      ]
    }
  ];

export default function FeatureTabs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleTabClick = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const hashToIndex: Record<string, number> = {
      '#features': 0,
      '#features-frontdesk': 0,
      '#features-tvcast': 1,
      '#features-housekeeping': 2,
      '#features-pos': 3,
      '#features-booking': 4,
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      const index = hashToIndex[hash];
      if (index !== undefined) {
        setActiveIndex(index);
        const section = document.getElementById('features');
        if (section) {
          const isMobile = window.innerWidth < 1024;
          const yOffset = isMobile ? -140 : -100;
          const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({
            top: y,
            behavior: 'smooth'
          });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    
    if (window.location.hash && hashToIndex[window.location.hash] !== undefined) {
      setActiveIndex(hashToIndex[window.location.hash]);
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    const activeBtn = document.getElementById(`tabBtn${tabs[activeIndex].id.replace('tab', '')}`);
    const navContainer = document.getElementById('featuresTabsControl');
    if (activeBtn && navContainer) {
      const btnOffsetLeft = activeBtn.offsetLeft;
      const btnWidth = activeBtn.offsetWidth;
      const navWidth = navContainer.offsetWidth;
      navContainer.scrollTo({
        left: btnOffsetLeft - navWidth / 2 + btnWidth / 2,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  const activeTab = tabs[activeIndex];
  const isEven = activeIndex % 2 === 1;

  return (
    <section className="section section-light features-tabs-section" id="features">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center" style={{ marginBottom: '2.5rem' }}>
          <h2 className="section-title" id="featuresSectionTitle">
            All-in-One Hotel PMS Features
          </h2>
          <p className="section-subtitle max-w-xl" style={{ marginLeft: 'auto', marginRight: 'auto', marginBottom: 0 }}>
            A user-friendly, cloud-based platform that simplifies hotel management—from front desk check-ins to housekeeping task updates, integrated POS billing, and real-time smart TV casting.
          </p>
        </div>

        {/* Capsule Navigation Pills */}
        <div className="features-capsule-nav" id="featuresTabsControl">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`feature-capsule ${activeIndex === index ? 'active' : ''}`}
              onClick={() => handleTabClick(index)}
              id={`tabBtn${tab.id.replace('tab', '')}`}
            >
              <i className={tab.icon}></i>
              <span>{tab.title}</span>
            </button>
          ))}
        </div>

        {/* Active Tab Content */}
        <div className="features-tab-panel" id="featuresTabsContent">
          <div
            key={activeTab.id}
            className={`feature-scroll-block ${isEven ? 'layout-reverse' : ''}`}
            id={`content-${activeTab.id}`}
          >
            {/* Text Content */}
            <div className="feature-block-info">
              <h3>
                <i className={activeTab.icon}></i> {activeTab.heading}
              </h3>
              <p>{activeTab.description}</p>
              
              <ul className="feature-block-bullets">
                {activeTab.bullets.map((bullet, idx) => (
                  <li key={idx} className="feature-block-bullet">
                    <i className="fas fa-check-circle"></i> {bullet}
                  </li>
                ))}
              </ul>
              
              <a href={activeTab.buttonLink} className="btn btn-primary">
                {activeTab.buttonText}
              </a>
            </div>

            {/* Visual Image Showcase */}
            <div className="feature-block-visual">
              <div className="graphic-bg-glow"></div>
              
              <div className="browser-mockup">
                <div className="browser-header">
                  <div className="browser-dots">
                    <span className="browser-dot red"></span>
                    <span className="browser-dot yellow"></span>
                    <span className="browser-dot green"></span>
                  </div>
                  <div className="browser-url-bar">
                    <i className="fas fa-lock" style={{ fontSize: '0.55rem', marginRight: '4px', color: '#10b981' }}></i>
                    {activeTab.urlBar}
                  </div>
                </div>
                <div className="browser-content">
                  <img src={activeTab.image} alt={activeTab.imageAlt} className="feature-block-img" />
                </div>
              </div>

              {/* Floating Badges */}
              {activeTab.badges.map((badge, bIdx) => (
                <div key={bIdx} className={`floating-badge ${badge.class}`}>
                  <div className="floating-badge-icon">
                    <i className={badge.icon}></i>
                  </div>
                  <div className="floating-badge-text">
                    <div className="floating-badge-title">{badge.title}</div>
                    <div className="floating-badge-value">{badge.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enterprise Admin & Multi-Property Management Showcase */}
        <div className="admin-showcase-section" style={{ marginTop: '5rem', paddingTop: '4rem', borderTop: '1px solid var(--border-light)' }}>
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="hero-tag" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <i className="fas fa-user-shield"></i> ENTERPRISE ADMIN & GOVERNANCE
            </div>
            <h2 className="section-title">
              Complete Multi-Property Admin Platform
            </h2>
            <p className="section-subtitle max-w-xl" style={{ marginLeft: 'auto', marginRight: 'auto', marginBottom: 0 }}>
              Deep operational insights, organization hierarchy trees, multi-city property administration, and a 4-tier escalation support network observed in live TripGzio PMS deployments.
            </p>
          </div>

          <div className="admin-showcase-grid">
            {/* Card 1: Org Dashboard */}
            <div className="admin-showcase-card">
              <div className="admin-card-image-wrap">
                <img src="/images/pms_org_dashboard.jpg" alt="TripGzio Organization Dashboard" className="admin-card-img" />
                <span className="admin-card-tag"><i className="fas fa-chart-pie"></i> Executive Overview</span>
              </div>
              <div className="admin-card-body">
                <h4>Multi-Property Executive Dashboard</h4>
                <p>
                  Track all managed hotels (e.g., Hyderabad, Warangal, Andhra) from a single view. Monitor total room capacity (300+ rooms), connected devices, active in-house guests, pending orders, MTD revenue, and guest feedback metrics in real-time.
                </p>
                <ul className="admin-card-list">
                  <li><i className="fas fa-check-circle"></i> Live multi-city property KPI cards</li>
                  <li><i className="fas fa-check-circle"></i> MTD revenue ledger & pending order alerts</li>
                  <li><i className="fas fa-check-circle"></i> System-wide announcements broadcasting</li>
                </ul>
              </div>
            </div>

            {/* Card 2: System Hierarchy */}
            <div className="admin-showcase-card">
              <div className="admin-card-image-wrap">
                <img src="/images/pms_system_hierarchy.jpg" alt="TripGzio System Hierarchy & Tenant Hub" className="admin-card-img" />
                <span className="admin-card-tag"><i className="fas fa-sitemap"></i> Tenant Hub</span>
              </div>
              <div className="admin-card-body">
                <h4>Tenant Hub & Visual Hierarchy Tree</h4>
                <p>
                  Govern complex hotel group structures using an interactive visual directory tree. Drill down into Organization Admins, Tenant Executives, Hotel Managers, and operational staff with strict role-based access control (RBAC).
                </p>
                <ul className="admin-card-list">
                  <li><i className="fas fa-check-circle"></i> Directory index filter & organization drill-down</li>
                  <li><i className="fas fa-check-circle"></i> Role-Based Access Control (RBAC) permissions</li>
                  <li><i className="fas fa-check-circle"></i> Manager & staff count tracking per property</li>
                </ul>
              </div>
            </div>

            {/* Card 3: Performance Analytics */}
            <div className="admin-showcase-card">
              <div className="admin-card-image-wrap">
                <img src="/images/pms_analytics_performance.jpg" alt="TripGzio Performance & TV Analytics" className="admin-card-img" />
                <span className="admin-card-tag"><i className="fas fa-chart-line"></i> Performance & OTT</span>
              </div>
              <div className="admin-card-body">
                <h4>Analytics & 1-Click CSV Financial Exports</h4>
                <p>
                  Comprehensive analytics modules covering Overview, TV Usage, OTT streaming (Netflix, YouTube), Revenue trends, Occupancy rates (%), and Operations SLA response times with instant CSV data exports.
                </p>
                <ul className="admin-card-list">
                  <li><i className="fas fa-check-circle"></i> In-room TV & OTT app engagement reports</li>
                  <li><i className="fas fa-check-circle"></i> Revenue trend & occupancy rate line graphs</li>
                  <li><i className="fas fa-check-circle"></i> Date range filterable 1-click CSV downloads</li>
                </ul>
              </div>
            </div>

            {/* Card 4: 4-Tier Support Escalation */}
            <div className="admin-showcase-card">
              <div className="admin-card-image-wrap">
                <img src="/images/pms_support_escalation.jpg" alt="TripGzio Customer Support Escalation Chain" className="admin-card-img" />
                <span className="admin-card-tag"><i className="fas fa-headset"></i> 4-Tier Support</span>
              </div>
              <div className="admin-card-body">
                <h4>4-Tier Support Escalation Chain</h4>
                <p>
                  Ensure zero downtime with a structured 4-level support escalation path: <strong>Reception → Property → Organisation → Super Admin</strong>. Track ticket statuses (Pending, In Progress, Completed, Reopened) with priority dispatching.
                </p>
                <ul className="admin-card-list">
                  <li><i className="fas fa-check-circle"></i> Structured 4-tier escalation path</li>
                  <li><i className="fas fa-check-circle"></i> Real-time ticket status & priority filters</li>
                  <li><i className="fas fa-check-circle"></i> Reopened ticket tracking & SLA audit logs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
