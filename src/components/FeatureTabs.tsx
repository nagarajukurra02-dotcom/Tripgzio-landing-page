import { useEffect, useRef, useState, useCallback } from 'react';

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
      buttonText: 'Request Front Desk Demo',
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isManualScrolling = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      if (isManualScrolling.current) return;

      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        // Mobile scroll-spy: Detect which slide block is currently in view
        let activeIdx = 0;
        const targetY = 150; // threshold line just below the sticky mobile headers

        tabs.forEach((tab, index) => {
          const el = document.getElementById(`content-${tab.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            // Check if card is occupying the active region
            if (rect.top <= targetY + 120 && rect.bottom >= targetY) {
              activeIdx = index;
            }
          }
        });
        
        setActiveIndex(activeIdx);
      } else {
        // Desktop progress scroll-spy
        const rect = container.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const stickyTop = 110;
        
        const startScrollY = rect.top - stickyTop;
        const totalScrollable = container.clientHeight - viewportHeight + stickyTop;
        
        if (totalScrollable <= 0) return;

        const scrolled = -startScrollY;
        const progress = Math.min(Math.max(scrolled / totalScrollable, 0), 1);

        const index = Math.min(
          tabs.length - 1,
          Math.floor(progress * tabs.length)
        );
        
        setActiveIndex(index);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleNavClick = useCallback((index: number) => {
    const container = containerRef.current;
    if (!container) return;

    setActiveIndex(index);
    isManualScrolling.current = true;

    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      const tabId = tabs[index].id;
      const el = document.getElementById(`content-${tabId}`);
      if (el) {
        // Mobile offset: 80px (header) + 55px (mobile horiz nav) + 15px margin = 150px
        const yOffset = -150;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({
          top: y,
          behavior: 'smooth'
        });
      }
    } else {
      const stickyTop = 110;
      const containerTop = container.getBoundingClientRect().top + window.pageYOffset;
      const totalScrollable = container.clientHeight - window.innerHeight + stickyTop;
      
      // Position target scroll offset in the center of the slide's active scroll region
      const targetProgress = (index + 0.5) / tabs.length;
      const targetScrollY = containerTop - stickyTop + (targetProgress * totalScrollable);
      
      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth'
      });
    }

    setTimeout(() => {
      isManualScrolling.current = false;
    }, 850);
  }, []);

  useEffect(() => {
    const hashToIndex: Record<string, number> = {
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
        setTimeout(() => {
          handleNavClick(index);
        }, 150);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    
    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [handleNavClick]);

  useEffect(() => {
    const activeBtn = document.getElementById(`tabBtn${tabs[activeIndex].id.replace('tab', '')}`);
    if (activeBtn) {
      activeBtn.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeIndex]);

  return (
    <>
      {/* Centered Heading and Subheading above the sticky slideshow container */}
      <div className="features-header-section text-center">
        <div className="container">
          <h2 className="section-title" id="featuresSectionTitle">
            All-in-One Hotel PMS Features
          </h2>
          <p className="section-subtitle max-w-xl" style={{ marginLeft: 'auto', marginRight: 'auto', marginBottom: 0 }}>
            A user-friendly, cloud-based platform that simplifies hotel management—from front desk check-ins to housekeeping task updates, integrated POS billing, and real-time smart TV casting.
          </p>
        </div>
      </div>

      {/* Tall Scroll Track Container */}
      <section 
        ref={containerRef} 
        className="section section-light features-scrollspy-section" 
        id="features"
        style={{ height: '420vh', position: 'relative', marginTop: '-2rem' }}
      >
        {/* Sticky Wrapper */}
        <div className="features-sticky-wrapper">
          <div className="container">
            <div className="features-scrollspy-layout">
              
              {/* Left Column: Sticky Sidebar containing ONLY features navigation */}
              <div className="features-sidebar-sticky">
                <div className="feature-scroll-nav" id="featuresTabsControl">
                  {tabs.map((tab, index) => {
                    const isRevealed = index <= activeIndex;
                    return (
                      <button
                        key={tab.id}
                        className={`feature-nav-item ${activeIndex === index ? 'active' : ''} ${isRevealed ? 'revealed' : ''}`}
                        onClick={() => handleNavClick(index)}
                        id={`tabBtn${tab.id.replace('tab', '')}`}
                      >
                        <span className="feature-nav-dot"></span>
                        <i className={tab.icon}></i>
                        <span className="feature-nav-label">{tab.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Absolutely Stacked Slides */}
              <div className="features-content-slides" id="featuresTabsContent">
                {tabs.map((tab, index) => {
                  let slideClass = "slide-future";
                  if (activeIndex === index) {
                    slideClass = "slide-active";
                  } else if (activeIndex > index) {
                    slideClass = "slide-past";
                  }

                  return (
                    <div
                      key={tab.id}
                      className={`feature-scroll-block ${slideClass}`}
                      id={`content-${tab.id}`}
                    >
                      {/* Text Content */}
                      <div className="feature-block-info">
                        <h3>
                          <i className={tab.icon}></i> {tab.heading}
                        </h3>
                        <p>{tab.description}</p>
                        
                        <ul className="feature-block-bullets">
                          {tab.bullets.map((bullet, idx) => (
                            <li key={idx} className="feature-block-bullet">
                              <i className="fas fa-check-circle"></i> {bullet}
                            </li>
                          ))}
                        </ul>
                        
                        <a href={tab.buttonLink} className="btn btn-primary">
                          {tab.buttonText}
                        </a>
                      </div>

                      {/* Visual Image Showcase with Mockups and Badges */}
                      <div className="feature-block-visual">
                        {/* Decorative background gradient blur */}
                        <div className="graphic-bg-glow"></div>
                        
                        {/* Browser Mockup Frame */}
                        <div className="browser-mockup">
                          <div className="browser-header">
                            <div className="browser-dots">
                              <span className="browser-dot red"></span>
                              <span className="browser-dot yellow"></span>
                              <span className="browser-dot green"></span>
                            </div>
                            <div className="browser-url-bar">
                              <i className="fas fa-lock" style={{ fontSize: '0.55rem', marginRight: '4px', color: '#10b981' }}></i>
                              {tab.urlBar}
                            </div>
                          </div>
                          <div className="browser-content">
                            <img src={tab.image} alt={tab.imageAlt} className="feature-block-img" />
                          </div>
                        </div>

                        {/* Floating Badges */}
                        {tab.badges.map((badge, bIdx) => (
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
                  );
                })}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
