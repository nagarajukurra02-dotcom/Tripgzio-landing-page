interface AboutPageProps {
  onNavigateHome: () => void;
}

export default function AboutPage({ onNavigateHome }: AboutPageProps) {
  return (
    <div className="about-page-root" id="aboutPage">
      {/* Hero Section */}
      <section className="about-hero-section">
        <div className="container">
          <div className="about-breadcrumb">
            <button onClick={onNavigateHome} className="breadcrumb-link-btn">
              <i className="fas fa-arrow-left"></i> Back to Home
            </button>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-curr">About TripGzio & Gigglezen Technologies</span>
          </div>

          <div className="about-hero-content text-center">
            <div className="hero-tag" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              <i className="fas fa-building-flag"></i> DEVELOPED BY GIGGLEZEN TECHNOLOGIES PVT LTD
            </div>
            <h1 className="about-hero-title">
              Next-Generation Cloud PMS Application & In-Room Smart TV Ecosystem
            </h1>
            <p className="about-hero-subtitle">
              TripGzio is an enterprise-grade, all-in-one <strong>Hotel Property Management System (PMS) Application</strong> architected and developed by <strong>Gigglezen Technologies Pvt Ltd</strong> to unify hotel operations, multi-property governance, and guest digital entertainment.
            </p>

            <div className="about-hero-actions">
              <a href="#pms-deep-dive" className="btn btn-primary">
                Explore PMS Application <i className="fas fa-arrow-down" style={{ marginLeft: '6px' }}></i>
              </a>
              <a href="#gigglezen-section" className="btn btn-outline">
                About Gigglezen Technologies <i className="fas fa-external-link-alt" style={{ marginLeft: '6px' }}></i>
              </a>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="about-stats-grid">
            <div className="about-stat-card">
              <div className="stat-icon"><i className="fas fa-cloud"></i></div>
              <div className="stat-number">99.99%</div>
              <div className="stat-label">Cloud Uptime & Reliability</div>
            </div>
            <div className="about-stat-card">
              <div className="stat-icon"><i className="fas fa-hotel"></i></div>
              <div className="stat-number">300+</div>
              <div className="stat-label">Managed Rooms & Units</div>
            </div>
            <div className="about-stat-card">
              <div className="stat-icon"><i className="fas fa-bolt"></i></div>
              <div className="stat-number">45%</div>
              <div className="stat-label">Faster Check-In & Folios</div>
            </div>
            <div className="about-stat-card">
              <div className="stat-icon"><i className="fas fa-server"></i></div>
              <div className="stat-number">0</div>
              <div className="stat-label">On-Premise Server Hardware</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Everything About TripGzio PMS Application */}
      <section className="section section-light" id="pms-deep-dive">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="hero-tag" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <i className="fas fa-laptop-code"></i> EVERYTHING ABOUT THE APPLICATION
            </div>
            <h2 className="section-title">What is TripGzio PMS Application?</h2>
            <p className="section-subtitle max-w-xl" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              A robust, 100% cloud-native Property Management System that eliminates operational silos by synchronizing front desk, housekeeping, F&B point-of-sale, direct bookings, and interactive guest room TV casting in real time.
            </p>
          </div>

          {/* Detailed PMS Core Pillars Grid */}
          <div className="pms-modules-grid">
            {/* Module 1 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#eff6ff', color: '#2563eb' }}>
                  <i className="fas fa-desktop"></i>
                </div>
                <div>
                  <span className="pms-badge">Core Operations</span>
                  <h3>Cloud Front Desk & Reservation Matrix</h3>
                </div>
              </div>
              <p>
                An interactive color-coded room matrix that lets front office managers allocate rooms, process lightning-fast check-ins/check-outs, manage group blocks, route billing, and search guest profiles with instant history recall.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Real-time visual room status & grid drag-and-drop</li>
                <li><i className="fas fa-check"></i> Multi-guest split folios & corporate account routing</li>
                <li><i className="fas fa-check"></i> Digital ID capture & zero-contact digital registration</li>
              </ul>
            </div>

            {/* Module 2 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#f0fdf4', color: '#16a34a' }}>
                  <i className="fas fa-broom"></i>
                </div>
                <div>
                  <span className="pms-badge" style={{ background: '#dcfce7', color: '#15803d' }}>Operations Sync</span>
                  <h3>Housekeeping & Floor Attendant App</h3>
                </div>
              </div>
              <p>
                Mobile-optimized task queues for room attendants and housekeeping supervisors. As soon as a guest checks out, rooms automatically transition to dirty and ping assigned floor staff.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Live room condition status: Clean, Dirty, Inspected, Out-of-Order</li>
                <li><i className="fas fa-check"></i> Priority queue for incoming VIP and early check-ins</li>
                <li><i className="fas fa-check"></i> In-room maintenance issue reporting with photo upload</li>
              </ul>
            </div>

            {/* Module 3 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#fef3c7', color: '#d97706' }}>
                  <i className="fas fa-utensils"></i>
                </div>
                <div>
                  <span className="pms-badge" style={{ background: '#fef3c7', color: '#b45309' }}>Revenue Hub</span>
                  <h3>Point of Sale (POS) & Outlets</h3>
                </div>
              </div>
              <p>
                Multi-outlet billing system for restaurants, bars, poolside cafes, spas, and gift shops. Post food, beverages, and service charges directly to the guest’s master room invoice.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Room verification before charge posting with PIN validation</li>
                <li><i className="fas fa-check"></i> Multi-tax breakdown (GST, VAT, Service Charges)</li>
                <li><i className="fas fa-check"></i> Kitchen Display System (KDS) & table order management</li>
              </ul>
            </div>

            {/* Module 4 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#faf5ff', color: '#9333ea' }}>
                  <i className="fas fa-tv"></i>
                </div>
                <div>
                  <span className="pms-badge" style={{ background: '#f3e8ff', color: '#7e22ce' }}>In-Room Tech</span>
                  <h3>Smart TV & Guest Casting (tv.tripgzio.com)</h3>
                </div>
              </div>
              <p>
                A breakthrough hospitality innovation connecting the PMS with in-room televisions. Guests scan a secure QR code to cast their own Netflix, YouTube, or Spotify, inspect their real-time folio bill, and order room amenities.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Zero personal credential leakage on hotel TVs</li>
                <li><i className="fas fa-check"></i> Interactive digital room service menu with direct POS routing</li>
                <li><i className="fas fa-check"></i> 1-touch express self-checkout & automated email invoice</li>
              </ul>
            </div>

            {/* Module 5 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#fdf2f8', color: '#db2777' }}>
                  <i className="fas fa-globe"></i>
                </div>
                <div>
                  <span className="pms-badge" style={{ background: '#fce7f3', color: '#be185d' }}>Direct Sales</span>
                  <h3>Commission-Free Booking Engine</h3>
                </div>
              </div>
              <p>
                Embeddable web booking engine that integrates directly into your hotel website, empowering guests to book rooms with real-time rate and inventory availability without paying hefty 15-25% OTA commissions.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Real-time inventory sync preventing double bookings</li>
                <li><i className="fas fa-check"></i> Multi-currency, multi-language, promo codes & add-on packages</li>
                <li><i className="fas fa-check"></i> Direct payment gateway integration (Stripe, Razorpay, etc.)</li>
              </ul>
            </div>

            {/* Module 6 */}
            <div className="pms-module-card">
              <div className="pms-module-header">
                <div className="pms-icon-box" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                  <i className="fas fa-sitemap"></i>
                </div>
                <div>
                  <span className="pms-badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>Enterprise Admin</span>
                  <h3>Multi-Property Hierarchy & Governance</h3>
                </div>
              </div>
              <p>
                Built for hotel chains, management groups, and multi-location operators. Oversee properties across multiple cities (e.g. Hyderabad, Warangal) from one master Organization Admin dashboard.
              </p>
              <ul className="pms-module-list">
                <li><i className="fas fa-check"></i> Visual Directory tree: Org Admin → Hotel Manager → Front Desk Staff</li>
                <li><i className="fas fa-check"></i> Consolidated financial reports & portfolio performance metrics</li>
                <li><i className="fas fa-check"></i> 4-Tier structured customer support escalation architecture</li>
              </ul>
            </div>
          </div>

          {/* PMS Application Architecture Highlights Banner */}
          <div className="architecture-banner">
            <div className="arch-header">
              <i className="fas fa-shield-halved" style={{ fontSize: '1.8rem', color: '#2563eb' }}></i>
              <div>
                <h3>Enterprise Cloud Architecture & Data Security</h3>
                <p>Engineered for high throughput, sub-second latency, and maximum reliability.</p>
              </div>
            </div>
            <div className="arch-features-grid">
              <div className="arch-item">
                <i className="fas fa-lock"></i>
                <strong>256-Bit SSL/TLS Encryption</strong>
                <span>Bank-level data security across all front desk, POS, and guest casting transactions.</span>
              </div>
              <div className="arch-item">
                <i className="fas fa-sync"></i>
                <strong>Real-Time WebSockets</strong>
                <span>Instant status synchronization between PMS front office, Housekeeping mobile, and room TVs.</span>
              </div>
              <div className="arch-item">
                <i className="fas fa-cloud-arrow-up"></i>
                <strong>Automated Cloud Backups</strong>
                <span>Continuous data replication across geo-distributed cloud instances with zero data loss.</span>
              </div>
              <div className="arch-item">
                <i className="fas fa-user-shield"></i>
                <strong>Strict Role-Based Access (RBAC)</strong>
                <span>Granular permission boundaries ensuring staff only access authorized functional areas.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: About Gigglezen Technologies Pvt Ltd */}
      <section className="section section-dark" id="gigglezen-section">
        <div className="container">
          <div className="company-showcase-wrap">
            <div className="company-badge-top">
              <i className="fas fa-certificate"></i> THE TECHNOLOGY PIONEER BEHIND TRIPGZIO
            </div>
            
            <h2 className="company-title">
              About <span>Gigglezen Technologies Pvt Ltd</span>
            </h2>
            
            <p className="company-lead">
              <strong>Gigglezen Technologies Pvt Ltd</strong> is a forward-thinking technology innovation and software development enterprise specializing in Cloud-Native Enterprise SaaS, IoT-Enabled Smart Screen Platforms, and Next-Gen Hospitality Solutions.
            </p>

            <div className="company-grid">
              {/* Left Column: Mission & Vision */}
              <div className="company-card">
                <div className="company-card-icon"><i className="fas fa-compass"></i></div>
                <h3>Our Vision & Mission</h3>
                <p>
                  At Gigglezen Technologies, our mission is to eliminate archaic on-premise hotel servers, clunky legacy software, and fragmented systems by engineering sleek, ultra-reliable, and unified cloud platforms that bring hoteliers and guests together.
                </p>
                <p>
                  We envision a hospitality industry where every property—from boutique resorts to sprawling multi-city hotel chains—operates with zero tech friction, maximizes profitability, and creates memorable digital experiences for modern travelers.
                </p>
              </div>

              {/* Middle Column: Engineering Excellence */}
              <div className="company-card">
                <div className="company-card-icon"><i className="fas fa-microchip"></i></div>
                <h3>Engineering Excellence</h3>
                <p>
                  TripGzio is the flagship product of Gigglezen Technologies’ dedicated hospitality software lab. Our architects and engineers have combined deep domain research with cutting-edge cloud engineering:
                </p>
                <ul className="company-list">
                  <li><i className="fas fa-check-circle"></i> High-performance React & TypeScript modern frontends</li>
                  <li><i className="fas fa-check-circle"></i> Low-latency WebSocket event streaming pipelines</li>
                  <li><i className="fas fa-check-circle"></i> Smart TV applications tailored for Samsung Tizen, LG webOS, & Android TV</li>
                  <li><i className="fas fa-check-circle"></i> Scalable multi-tenant databases with strict tenant isolation</li>
                </ul>
              </div>

              {/* Right Column: Core Company Values */}
              <div className="company-card">
                <div className="company-card-icon"><i className="fas fa-handshake"></i></div>
                <h3>Core Values & Commitment</h3>
                <p>
                  Gigglezen Technologies was built upon four unshakeable pillars:
                </p>
                <div className="value-pills">
                  <div className="value-pill">
                    <strong>1. Customer Obsession:</strong> 24/7 dedicated support for active properties.
                  </div>
                  <div className="value-pill">
                    <strong>2. Flawless Design:</strong> World-class UI/UX that requires zero staff training.
                  </div>
                  <div className="value-pill">
                    <strong>3. Data Sovereignty:</strong> Uncompromised privacy and enterprise-grade security.
                  </div>
                  <div className="value-pill">
                    <strong>4. Rapid Innovation:</strong> Continuous monthly feature updates driven by user feedback.
                  </div>
                </div>
              </div>
            </div>

            {/* Company Info Box */}
            <div className="company-footer-box">
              <div className="company-meta-grid">
                <div className="company-meta-item">
                  <span className="meta-title"><i className="fas fa-building"></i> Registered Name</span>
                  <span className="meta-val">Gigglezen Technologies Pvt Ltd</span>
                </div>
                <div className="company-meta-item">
                  <span className="meta-title"><i className="fas fa-laptop-code"></i> Product Flagship</span>
                  <span className="meta-val">TripGzio Cloud PMS & Smart TV Ecosystem</span>
                </div>
                <div className="company-meta-item">
                  <span className="meta-title"><i className="fas fa-headset"></i> Support Network</span>
                  <span className="meta-val">24/7 Priority Support • 4-Tier Escalation</span>
                </div>
                <div className="company-meta-item">
                  <span className="meta-title"><i className="fas fa-globe"></i> Global Website</span>
                  <span className="meta-val"><a href="https://tripgzio.com" target="_blank" rel="noopener noreferrer" style={{ color: '#60a5fa', textDecoration: 'underline' }}>tripgzio.com</a></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="container text-center">
          <div className="about-cta-card">
            <h2>Ready to Transform Your Hotel Operations?</h2>
            <p>
              Experience the power of TripGzio Cloud PMS Application & Smart TV Ecosystem built with pride by Gigglezen Technologies Pvt Ltd.
            </p>
            <div className="about-cta-buttons">
              <button onClick={onNavigateHome} className="btn btn-accent btn-lg">
                <i className="fas fa-play-circle" style={{ marginRight: '8px' }}></i> Request 14-Day Free Demo
              </button>
              <a href="http://localhost:5174/" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                <i className="fas fa-tv" style={{ marginRight: '8px' }}></i> Try Smart TV App Live
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
