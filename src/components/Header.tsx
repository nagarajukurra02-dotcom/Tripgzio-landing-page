import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileActive, setIsMobileActive] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [bannerHeight, setBannerHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateBannerHeight = () => {
      const banner = document.getElementById('promoBanner');
      if (banner) {
        setBannerHeight(banner.clientHeight);
      } else {
        setBannerHeight(0);
      }
    };

    updateBannerHeight();

    window.addEventListener('resize', updateBannerHeight);

    const observer = new MutationObserver(updateBannerHeight);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('resize', updateBannerHeight);
      observer.disconnect();
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileActive(!isMobileActive);
  };

  const handleLinkClick = () => {
    setIsMobileActive(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (menuName: string, e: React.MouseEvent) => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      e.preventDefault();
      if (activeDropdown === menuName) {
        setActiveDropdown(null);
      } else {
        setActiveDropdown(menuName);
      }
    }
  };

  return (
    <header 
      id="header" 
      className={isScrolled ? 'scrolled' : ''}
      style={{
        top: isScrolled ? 0 : `${bannerHeight}px`
      }}
    >
      <div className="nav-container">
        {/* Brand Logo */}
        <a href="#" className="brand" id="brandLogo" onClick={handleLinkClick}>
          <img src="/images/PMS.svg" alt="TripGzio" className="brand-logo-img" />
        </a>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isMobileActive ? 'active' : ''}`} id="navMenu">
          <li className={`nav-item ${activeDropdown === 'features' ? 'open' : ''}`}>
            <a 
              href="#features" 
              className="nav-link"
              onClick={(e) => toggleDropdown('features', e)}
            >
              Product Features <i className="fas fa-chevron-down"></i>
            </a>
            <ul className="nav-dropdown">
              <li className="dropdown-item">
                <a href="#features-frontdesk" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Cloud Front Desk</span>
                  <span className="dropdown-desc">Centralized reservations & grid management</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-tvcast" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Smart TV Casting</span>
                  <span className="dropdown-desc">In-room entertainment integration</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-housekeeping" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Housekeeping Sync</span>
                  <span className="dropdown-desc">Real-time room status updates</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-pos" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Point of Sale (POS)</span>
                  <span className="dropdown-desc">F&B, spa and activity billing routing</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-booking" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Booking Engine</span>
                  <span className="dropdown-desc">Direct commission-free room bookings</span>
                </a>
              </li>
            </ul>
          </li>
          
          <li className={`nav-item ${activeDropdown === 'solutions' ? 'open' : ''}`}>
            <a 
              href="#best-features" 
              className="nav-link"
              onClick={(e) => toggleDropdown('solutions', e)}
            >
              Solutions <i className="fas fa-chevron-down"></i>
            </a>
            <ul className="nav-dropdown">
              <li className="dropdown-item">
                <a href="#demo-form" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Resorts & Boutiques</span>
                  <span className="dropdown-desc">Customized guest experiences</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#demo-form" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Independent Hotels</span>
                  <span className="dropdown-desc">Affordable, cloud PMS modules</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#tv-spotlight" className="dropdown-link" onClick={handleLinkClick}>
                  <span className="dropdown-title">Smart Room Tech</span>
                  <span className="dropdown-desc">Integrated guest casting & TV portal</span>
                </a>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <a href="#best-features" className="nav-link" onClick={handleLinkClick}>System Features</a>
          </li>
          <li className="nav-item">
            <a href="#testimonials" className="nav-link" onClick={handleLinkClick}>Reviews</a>
          </li>
          <li className="nav-item">
            <a href="#faqs" className="nav-link" onClick={handleLinkClick}>FAQ</a>
          </li>
        </ul>

        {/* Header Action Buttons */}
        <div className="nav-actions">
          <a href="https://tripgzio.com/login?redirect=https://tv.tripgzio.com" className="btn btn-text" id="loginBtn">Login</a>
          <a href="#demo-form" className="btn btn-accent btn-sm" id="demoBtn" onClick={handleLinkClick}>Free Trial</a>
        </div>

        {/* Hamburger Toggle for Mobile */}
        <div className="mobile-toggle" id="mobileToggle" onClick={toggleMobileMenu}>
          <i className={isMobileActive ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>
      </div>
    </header>
  );
}
