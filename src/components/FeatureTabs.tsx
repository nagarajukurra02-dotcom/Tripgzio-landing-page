import { useEffect, useState, useCallback } from 'react';

type TabId = 'tabFrontDesk' | 'tabHierarchy' | 'tabProperties' | 'tabAnalytics' | 'tabSupport' | 'tabTVCast';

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
      title: 'Org Dashboard',
      icon: 'fas fa-chart-pie',
      heading: 'Multi-Property Organization Dashboard',
      description: "Monitor all hotel properties from a single executive console. Track room allocations, active connected smart devices, live guest count, pending orders, MTD revenue, and customer feedback across your entire portfolio.",
      bullets: [
        'Multi-property portfolio overview (Hyderabad, Warangal, Andhra)',
        'Real-time room occupancy & device connectivity metrics',
        'MTD revenue tracking & pending order alerts',
        'Unified feedback & guest announcement management'
      ],
      buttonText: 'Explore Org Dashboard',
      buttonLink: '#demo-form',
      image: '/images/pms_org_dashboard.jpg',
      imageAlt: 'TripGzio Organization Dashboard Display',
      urlBar: 'dashboard.tripgzio.com/dashboard',
      badges: [
        { title: 'Live Portfolio', value: '3 Active Properties', icon: 'fas fa-city', class: 'badge-tl' },
        { title: 'Room Health', value: '300 Total Rooms Synced', icon: 'fas fa-check-circle', class: 'badge-br' }
      ]
    },
    {
      id: 'tabHierarchy',
      title: 'System Hierarchy',
      icon: 'fas fa-sitemap',
      heading: 'Organization Hierarchy & Tenant Hub',
      description: 'Manage enterprise organization structures with visual drill-down hierarchy trees. Assign executive roles, tenant administrators, property managers, and hotel operational staff with strict role-based access control.',
      bullets: [
        'Visual directory index & tenant drill-down map',
        'Role-based access control (RBAC)',
        'Executive, manager & staff level permissions',
        'Multi-tenant hotel group governance'
      ],
      buttonText: 'Manage System Hierarchy',
      buttonLink: '#demo-form',
      image: '/images/pms_system_hierarchy.jpg',
      imageAlt: 'TripGzio System Hierarchy & Tenant Hub',
      urlBar: 'dashboard.tripgzio.com/system-hierarchy',
      badges: [
        { title: 'Org Hierarchy', value: 'Tenant Drill-down Mode', icon: 'fas fa-sitemap', class: 'badge-tl' },
        { title: 'Admin Controls', value: 'Role-Based Permissions', icon: 'fas fa-user-shield', class: 'badge-br' }
      ]
    },
    {
      id: 'tabProperties',
      title: 'Properties Admin',
      icon: 'fas fa-building',
      heading: 'Property & Room Capacity Management',
      description: 'Add and configure hotel properties across multiple cities. Control subscription plan tiers, room capacity caps, connected TV devices, custom hotel branding, and automated audit logging.',
      bullets: [
        'Multi-city hotel management (Hyderabad, Warangal, Andhra)',
        'Subscription plan & room capacity management',
        'Device connection & hardware tracking',
        'System audit logs & custom branding settings'
      ],
      buttonText: 'View Property Management',
      buttonLink: '#demo-form',
      image: '/images/pms_properties_admin.jpg',
      imageAlt: 'TripGzio Properties Management View',
      urlBar: 'dashboard.tripgzio.com/properties',
      badges: [
        { title: 'Active Hotels', value: 'Hyderabad, Warangal & Andhra', icon: 'fas fa-building', class: 'badge-tl' },
        { title: 'Capacities', value: '100 Rooms Per Property', icon: 'fas fa-door-open', class: 'badge-br' }
      ]
    },
    {
      id: 'tabAnalytics',
      title: 'Analytics & SLA',
      icon: 'fas fa-chart-line',
      heading: 'Performance & TV Streaming Analytics',
      description: 'Deep dive into property performance metrics. Monitor in-room smart TV usage, OTT app streaming engagement, occupancy trends, revenue analytics, and Operations SLA compliance with instant CSV exports.',
      bullets: [
        'Smart TV & OTT streaming engagement reports',
        'Revenue trend & occupancy rate line graphs',
        'Operations & SLA response tracking',
        'Filterable date ranges & 1-click CSV exports'
      ],
      buttonText: 'View Performance Analytics',
      buttonLink: '#demo-form',
      image: '/images/pms_analytics_performance.jpg',
      imageAlt: 'TripGzio Analytics and Performance Metrics',
      urlBar: 'dashboard.tripgzio.com/analytics',
      badges: [
        { title: 'TV Analytics', value: 'Live OTT & App Usage', icon: 'fas fa-chart-line', class: 'badge-tl' },
        { title: 'CSV Exports', value: '1-Click Financial Reports', icon: 'fas fa-file-csv', class: 'badge-br' }
      ]
    },
    {
      id: 'tabSupport',
      title: 'Customer Support',
      icon: 'fas fa-headset',
      heading: '4-Tier Escalation Chain & Support',
      description: 'Resolve operational tickets swiftly through a structured 4-tier escalation path: Reception → Property Manager → Organisation Admin → Super Admin. Filter by priority, status, and track SLA response times.',
      bullets: [
        '4-Tier Escalation Path (Reception to Super Admin)',
        'Priority-based support ticket dispatching',
        'Real-time status tracking (Pending, In Progress, Completed)',
        'Reopened ticket management & audit history'
      ],
      buttonText: 'Access Support Portal',
      buttonLink: '#demo-form',
      image: '/images/pms_support_escalation.jpg',
      imageAlt: 'TripGzio Customer Support Escalation Chain',
      urlBar: 'dashboard.tripgzio.com/customer-support',
      badges: [
        { title: 'Escalation Chain', value: 'Reception → Org → Super Admin', icon: 'fas fa-headset', class: 'badge-tl' },
        { title: 'SLA Tracking', value: 'Priority Ticket Resolution', icon: 'fas fa-shield-alt', class: 'badge-br' }
      ]
    },
    {
      id: 'tabTVCast',
      title: 'Smart TV Companion',
      icon: 'fas fa-tv',
      heading: 'In-Room Guest TV & Casting Companion',
      description: 'Transform in-room televisions into interactive guest hubs. Guests cast content securely from their mobile devices without saving credentials, view room folios, order F&B, and request express check-out.',
      bullets: [
        'Zero-password guest casting (Netflix/YouTube)',
        'Interactive room service menu on TV',
        'Live PMS room bill & order tracking',
        'Express checkout via TV remote'
      ],
      buttonText: 'Explore TV Features',
      buttonLink: '#tv-spotlight',
      image: '/images/guest_room_tv_cast.png',
      imageAlt: 'TripGzio TV Room Setup',
      urlBar: 'tv.tripgzio.com/?room=204',
      badges: [
        { title: 'Active Cast', value: 'Phone -> Room TV', icon: 'fas fa-mobile-alt', class: 'badge-tl' },
        { title: 'Smart Sync', value: 'Live Folio Connected', icon: 'fas fa-sync-alt', class: 'badge-br' }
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
      '#features-org': 0,
      '#features-hierarchy': 1,
      '#features-properties': 2,
      '#features-analytics': 3,
      '#features-support': 4,
      '#features-tvcast': 5,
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
      </div>
    </section>
  );
}
