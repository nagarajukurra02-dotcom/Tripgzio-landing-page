import { useState, useEffect } from 'react';

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CountryInfo {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  digits?: number;
}

const COUNTRIES: CountryInfo[] = [
  { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳', digits: 10 },
  { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸', digits: 10 },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧', digits: 10 },
  { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪', digits: 9 },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦', digits: 9 },
  { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬', digits: 8 },
  { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺', digits: 9 },
  { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦', digits: 10 },
  { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪', digits: 10 },
  { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷', digits: 9 },
  { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸', digits: 9 },
  { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹', digits: 10 },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱', digits: 9 },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭', digits: 9 },
  { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾', digits: 10 },
  { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭', digits: 9 },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩', digits: 10 },
  { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭', digits: 10 },
  { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳', digits: 9 },
  { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵', digits: 10 },
  { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷', digits: 10 },
  { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿', digits: 9 },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦', digits: 9 },
  { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷', digits: 11 },
  { code: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽', digits: 10 },
  { code: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦', digits: 8 },
  { code: 'OM', name: 'Oman', dialCode: '+968', flag: '🇴🇲', digits: 8 },
  { code: 'KW', name: 'Kuwait', dialCode: '+965', flag: '🇰🇼', digits: 8 },
  { code: 'BH', name: 'Bahrain', dialCode: '+973', flag: '🇧🇭', digits: 8 },
  { code: 'MV', name: 'Maldives', dialCode: '+960', flag: '🇲🇻', digits: 7 },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰', digits: 9 },
  { code: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵', digits: 10 },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩', digits: 10 },
  { code: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷', digits: 10 },
  { code: 'GR', name: 'Greece', dialCode: '+30', flag: '🇬🇷', digits: 10 },
  { code: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹', digits: 9 },
  { code: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪', digits: 9 },
  { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪', digits: 9 },
  { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴', digits: 8 },
  { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰', digits: 8 },
  { code: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮', digits: 9 },
  { code: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱', digits: 9 },
  { code: 'AT', name: 'Austria', dialCode: '+43', flag: '🇦🇹', digits: 10 },
  { code: 'BE', name: 'Belgium', dialCode: '+32', flag: '🇧🇪', digits: 9 },
  { code: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬', digits: 10 },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬', digits: 10 },
  { code: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪', digits: 9 },
  { code: 'OTHER', name: 'Other Countries', dialCode: '+', flag: '🌐', digits: 10 }
];

interface FormData {
  hotel_name: string;
  email: string;
  country_dial: string;
  country_name: string;
  country_flag: string;
  phone: string;
  hotel_location: string;
  name: string;
  rooms_count: string;
}

const initialFormData: FormData = {
  hotel_name: '',
  email: '',
  country_dial: '+91',
  country_name: 'India',
  country_flag: '🇮🇳',
  phone: '',
  hotel_location: '',
  name: '',
  rooms_count: '25 - 50 Rooms'
};

export default function FreeTrialModal({ isOpen, onClose }: FreeTrialModalProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedDial = e.target.value;
    const country = COUNTRIES.find((c) => c.dialCode === selectedDial) || COUNTRIES[0];
    setFormData((prev) => ({
      ...prev,
      country_dial: country.dialCode,
      country_name: country.name,
      country_flag: country.flag
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Mobile number: only numbers allowed, maximum 12 digits
    if (name === 'phone') {
      const numbersOnly = value.replace(/[^0-9]/g, '');
      if (numbersOnly.length <= 12) {
        setFormData((prev) => ({ ...prev, phone: numbersOnly }));
      }
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.hotel_name.trim()) {
      setErrorMessage('Please enter your Hotel / Property name.');
      return;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Please enter a valid business email address.');
      return;
    }
    // Validate phone number: 10 to 12 numeric digits
    if (!/^[0-9]{10,12}$/.test(formData.phone.trim())) {
      setErrorMessage('Please enter a valid mobile number.');
      return;
    }
    if (!formData.hotel_location.trim()) {
      setErrorMessage('Please enter the location of your hotel (City, Country).');
      return;
    }

    setLoading(true);

    try {
      // Simulate quick provisioning feedback
      await new Promise((resolve) => setTimeout(resolve, 600));

      const fullPhoneNumber = `${formData.country_dial} ${formData.phone.trim()}`;

      // Store lead locally for persistence
      try {
        const existingLeads = JSON.parse(localStorage.getItem('tripgzio_trial_leads') || '[]');
        existingLeads.push({
          ...formData,
          full_phone: fullPhoneNumber,
          submittedAt: new Date().toISOString()
        });
        localStorage.setItem('tripgzio_trial_leads', JSON.stringify(existingLeads));
      } catch {
        // Ignore localStorage errors
      }

      setSubmittedData({ ...formData });
    } catch {
      setSubmittedData({ ...formData });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrorMessage('');
    setSubmittedData(null);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(2, 6, 23, 0.85)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        animation: 'fadeIn 0.25s ease-out'
      }}
    >
      <div
        className="hide-scrollbar"
        style={{
          width: '100%',
          maxWidth: '700px',
          maxHeight: '94vh',
          overflowY: 'auto',
          scrollbarWidth: 'none', /* Firefox */
          msOverflowStyle: 'none', /* IE and Edge */
          background: 'linear-gradient(145deg, #0d1e38 0%, #060e1a 100%)',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          borderRadius: '24px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 50px rgba(0, 216, 255, 0.2)',
          padding: '2rem 2.25rem',
          position: 'relative',
          color: '#ffffff'
        }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#94a3b8',
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'all 0.2s',
            zIndex: 10
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#ffffff';
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)';
            e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#94a3b8';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
          }}
        >
          <i className="fas fa-times"></i>
        </button>

        {/* Modal Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 14px',
              borderRadius: '9999px',
              background: 'rgba(37, 99, 235, 0.2)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              color: '#38bdf8',
              fontSize: '0.78rem',
              fontWeight: 600,
              marginBottom: '0.5rem'
            }}
          >
            <i className="fas fa-sparkles" style={{ color: '#00d8ff' }}></i> 14-Day Free Access - Instant Setup
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
            Start Your 14-Day Free PMS Trial
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto', lineHeight: '1.4' }}>
            Enter your property details below to launch your complete cloud PMS & TV companion trial.
          </p>
        </div>

        {!submittedData ? (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem'
            }}>
              {/* 1. Hotel Name (Required) */}
              <div>
                <label htmlFor="modal_hotel_name" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Hotel / Property Name <span style={{ color: '#38bdf8' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <i className="fas fa-hotel" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                  <input
                    type="text"
                    id="modal_hotel_name"
                    name="hotel_name"
                    placeholder="e.g. Lumina Grand Hotel"
                    required
                    value={formData.hotel_name}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* 2. Business Email / Mail ID (Required) */}
              <div>
                <label htmlFor="modal_email" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Business Mail ID <span style={{ color: '#38bdf8' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <i className="fas fa-envelope" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                  <input
                    type="email"
                    id="modal_email"
                    name="email"
                    placeholder="e.g. gm@luminagrand.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* 3. Mobile Number with Country Dial Code Selector */}
              <div>
                <label htmlFor="modal_phone" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Mobile Number <span style={{ color: '#38bdf8' }}>*</span>
                </label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  {/* Country Selector Dropdown */}
                  <div style={{ position: 'relative', width: '140px', flexShrink: 0 }}>
                    <select
                      id="modal_country_code"
                      aria-label="Select Country Code"
                      value={formData.country_dial}
                      onChange={handleCountryChange}
                      style={{
                        width: '100%',
                        padding: '0.72rem 0.6rem 0.72rem 0.75rem',
                        background: '#0f172a',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        borderRadius: '10px',
                        color: '#ffffff',
                        fontSize: '0.86rem',
                        outline: 'none',
                        cursor: 'pointer',
                        fontWeight: 600
                      }}
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.code + c.dialCode} value={c.dialCode} style={{ background: '#0f172a', color: '#ffffff' }}>
                          {c.flag} {c.dialCode} ({c.name})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Phone Number Input */}
                  <div style={{ position: 'relative', flex: 1 }}>
                    <i className="fas fa-phone-alt" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                    <input
                      type="tel"
                      id="modal_phone"
                      name="phone"
                      placeholder="Mobile number"
                      required
                      maxLength={12}
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handleChange}
                      style={{
                        width: '100%',
                        padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                        background: 'rgba(15, 23, 42, 0.8)',
                        border: formData.phone.length > 0 && formData.phone.length < 10
                          ? '1px solid rgba(245, 158, 11, 0.5)'
                          : '1px solid rgba(56, 189, 248, 0.25)',
                        borderRadius: '10px',
                        color: '#ffffff',
                        fontSize: '0.9rem',
                        outline: 'none',
                        letterSpacing: formData.phone.length > 0 ? '1px' : 'normal'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 4. Hotel Location (Required) */}
              <div>
                <label htmlFor="modal_hotel_location" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Location of Hotel <span style={{ color: '#38bdf8' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <i className="fas fa-map-marker-alt" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                  <input
                    type="text"
                    id="modal_hotel_location"
                    name="hotel_location"
                    placeholder="e.g. San Francisco, USA / Goa, India"
                    required
                    value={formData.hotel_location}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* 5. Contact Person Name (Optional) */}
              <div>
                <label htmlFor="modal_name" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Your Name <span style={{ color: '#64748b', fontWeight: 400 }}>(Optional)</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <i className="fas fa-user" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                  <input
                    type="text"
                    id="modal_name"
                    name="name"
                    placeholder="e.g. Elena Rostova"
                    value={formData.name}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                      background: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* 6. Rooms count */}
              <div>
                <label htmlFor="modal_rooms_count" style={{ display: 'block', color: '#cbd5e1', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Total Rooms in Property
                </label>
                <div style={{ position: 'relative' }}>
                  <i className="fas fa-bed" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', fontSize: '0.85rem' }}></i>
                  <select
                    id="modal_rooms_count"
                    name="rooms_count"
                    value={formData.rooms_count}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '0.72rem 0.9rem 0.72rem 2.4rem',
                      background: '#0f172a',
                      border: '1px solid rgba(56, 189, 248, 0.25)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="1 - 24 Rooms">1 - 24 Rooms (Boutique / B&B)</option>
                    <option value="25 - 50 Rooms">25 - 50 Rooms (Mid-Scale Hotel)</option>
                    <option value="51 - 100 Rooms">51 - 100 Rooms (Resort / Lodge)</option>
                    <option value="100+ Rooms">100+ Rooms (Multi-Property Enterprise)</option>
                  </select>
                </div>
              </div>
            </div>

            {errorMessage && (
              <div style={{
                background: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#fca5a5',
                padding: '0.65rem 1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <i className="fas fa-exclamation-circle"></i> {errorMessage}
              </div>
            )}

            <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #00d8ff 0%, #0284c7 100%)',
                  color: '#060e1a',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '0.85rem 2rem',
                  boxShadow: '0 4px 20px rgba(0, 216, 255, 0.35)',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.75 : 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Provisioning Trial...
                  </>
                ) : (
                  <>
                    Claim 14-Day Free Access <i className="fas fa-arrow-right"></i>
                  </>
                )}
              </button>
              <div style={{ marginTop: '0.5rem', color: '#64748b', fontSize: '0.75rem' }}>
                <i className="fas fa-lock" style={{ marginRight: '4px' }}></i> Instant activation - 100% Free - No credit card required
              </div>
            </div>
          </form>
        ) : (
          <div style={{
            background: 'rgba(37, 99, 235, 0.12)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            padding: '2rem 1.5rem',
            borderRadius: '16px',
            textAlign: 'center'
          }}>
            <i className="fas fa-check-circle" style={{ color: '#00d8ff', fontSize: '2.75rem', marginBottom: '0.75rem', display: 'block' }}></i>
            <h3 style={{ color: '#ffffff', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Free Trial Request Registered!
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: '460px', margin: '0 auto 1.25rem', lineHeight: '1.5' }}>
              Your TripGzio cloud trial environment has been initialized for <strong style={{ color: '#38bdf8' }}>{submittedData.hotel_name}</strong> in <strong style={{ color: '#38bdf8' }}>{submittedData.hotel_location}</strong>.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '8px',
              background: 'rgba(15, 23, 42, 0.7)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              borderRadius: '10px',
              padding: '0.85rem 1.1rem',
              textAlign: 'left',
              marginBottom: '1.25rem',
              fontSize: '0.82rem'
            }}>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '0.7rem' }}>HOTEL NAME</span>
                <span style={{ color: '#f8fafc', fontWeight: 600 }}>{submittedData.hotel_name}</span>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '0.7rem' }}>LOCATION</span>
                <span style={{ color: '#f8fafc', fontWeight: 600 }}>{submittedData.hotel_location}</span>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '0.7rem' }}>EMAIL</span>
                <span style={{ color: '#f8fafc', fontWeight: 600 }}>{submittedData.email}</span>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '0.7rem' }}>MOBILE NUMBER</span>
                <span style={{ color: '#f8fafc', fontWeight: 600 }}>
                  {submittedData.country_flag} {submittedData.country_dial} {submittedData.phone}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={handleReset}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(56, 189, 248, 0.4)',
                  color: '#38bdf8',
                  padding: '0.5rem 1.1rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Register another hotel
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  background: 'linear-gradient(135deg, #00d8ff 0%, #0284c7 100%)',
                  border: 'none',
                  color: '#060e1a',
                  padding: '0.5rem 1.35rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
