import { useState, useEffect } from 'react';
import { ENV } from '../config/env';

interface HeaderProps {
  currentPage?: 'home' | 'about';
  onNavigate?: (page: 'home' | 'about') => void;
  onOpenTrialModal?: () => void;
}

export default function Header({ currentPage = 'home', onNavigate, onOpenTrialModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileActive, setIsMobileActive] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [bannerHeight, setBannerHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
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

    window.addEventListener('resize', updateBannerHeight, { passive: true });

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

  const handleLinkClick = (targetPage: 'home' | 'about' = 'home') => {
    setIsMobileActive(false);
    setActiveDropdown(null);
    if (onNavigate) {
      onNavigate(targetPage);
    }
  };

  const handleTrialClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileActive(false);
    setActiveDropdown(null);
    if (onOpenTrialModal) {
      onOpenTrialModal();
    } else {
      window.dispatchEvent(new CustomEvent('open-free-trial-modal'));
    }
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
        <a 
          href="#" 
          className="brand" 
          id="brandLogo" 
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
            window.location.hash = '';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img src="/images/PMS.svg" alt="TripGzio" className="brand-logo-img" />
        </a>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isMobileActive ? 'active' : ''}`} id="navMenu">
          <li className={`nav-item ${activeDropdown === 'features' ? 'open' : ''}`}>
            <a 
              href="#features" 
              className="nav-link"
              onClick={(e) => {
                if (currentPage === 'about') {
                  handleLinkClick('home');
                } else {
                  toggleDropdown('features', e);
                }
              }}
            >
              Product Features <i className="fas fa-chevron-down"></i>
            </a>
            <ul className="nav-dropdown">
              <li className="dropdown-item">
                <a href="#features-frontdesk" className="dropdown-link" onClick={() => handleLinkClick('home')}>
                  <span className="dropdown-title">Cloud Front Desk</span>
                  <span className="dropdown-desc">Centralized reservations & grid management</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" className="dropdown-link" onClick={() => handleLinkClick('home')}>
                  <span className="dropdown-title">Smart TV App <i className="fas fa-external-link-alt" style={{ fontSize: '0.72rem', marginLeft: '4px', opacity: 0.7 }}></i></span>
                  <span className="dropdown-desc">Samsung, LG & Android TV in-room app</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-housekeeping" className="dropdown-link" onClick={() => handleLinkClick('home')}>
                  <span className="dropdown-title">Housekeeping Sync</span>
                  <span className="dropdown-desc">Real-time room status updates</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-pos" className="dropdown-link" onClick={() => handleLinkClick('home')}>
                  <span className="dropdown-title">Point of Sale (POS)</span>
                  <span className="dropdown-desc">F&B, spa and activity billing routing</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#features-booking" className="dropdown-link" onClick={() => handleLinkClick('home')}>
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
              onClick={(e) => {
                if (currentPage === 'about') {
                  handleLinkClick('home');
                } else {
                  toggleDropdown('solutions', e);
                }
              }}
            >
              Solutions <i className="fas fa-chevron-down"></i>
            </a>
            <ul className="nav-dropdown">
              <li className="dropdown-item">
                <a href="#demo-form" className="dropdown-link" onClick={handleTrialClick}>
                  <span className="dropdown-title">Resorts & Boutiques</span>
                  <span className="dropdown-desc">Customized guest experiences</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href="#demo-form" className="dropdown-link" onClick={handleTrialClick}>
                  <span className="dropdown-title">Independent Hotels</span>
                  <span className="dropdown-desc">Affordable, cloud PMS modules</span>
                </a>
              </li>
              <li className="dropdown-item">
                <a href={ENV.TV_APP_URL} target="_blank" rel="noopener noreferrer" className="dropdown-link" onClick={() => handleLinkClick('home')}>
                  <span className="dropdown-title">Smart TV Application <i className="fas fa-external-link-alt" style={{ fontSize: '0.72rem', marginLeft: '4px', opacity: 0.7 }}></i></span>
                  <span className="dropdown-desc">Integrated guest casting & TV portal</span>
                </a>
              </li>
            </ul>
          </li>

          <li className="nav-item">
            <a 
              href="#best-features" 
              className="nav-link" 
              onClick={() => handleLinkClick('home')}
            >
              System Features
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#testimonials" 
              className="nav-link" 
              onClick={() => handleLinkClick('home')}
            >
              Reviews
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#faqs" 
              className="nav-link" 
              onClick={() => handleLinkClick('home')}
            >
              FAQ
            </a>
          </li>
          <li className="nav-item">
            <a 
              href="#about" 
              className={`nav-link ${currentPage === 'about' ? 'active-nav-link' : ''}`}
              style={currentPage === 'about' ? { color: '#2563eb', fontWeight: '700' } : {}}
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'about';
                handleLinkClick('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              About
            </a>
          </li>
        </ul>

        {/* Header Action Button (Free Trial Only) */}
        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-accent btn-sm"
            id="demoBtn"
            onClick={handleTrialClick}
            style={{ cursor: 'pointer', border: 'none' }}
          >
            Free Trial
          </button>
        </div>

        {/* Hamburger Toggle for Mobile */}
        <div className="mobile-toggle" id="mobileToggle" onClick={toggleMobileMenu}>
          <i className={isMobileActive ? 'fas fa-times' : 'fas fa-bars'}></i>
        </div>
      </div>
    </header>
  );
}
