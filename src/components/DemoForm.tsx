import { useState } from 'react';

export default function DemoForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setEmail('');
    setSubmitted(false);
  };

  return (
    <section className="section section-dark" id="demo-form" style={{ paddingTop: '5rem', paddingBottom: '5rem' }}>
      <div className="container">
        <div className="cta-banner" style={{
          background: 'linear-gradient(135deg, #0d1e38 0%, #060e1a 100%)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          boxShadow: '0 25px 50px -12px rgba(2, 6, 23, 0.7), 0 0 35px rgba(37, 99, 235, 0.15)',
          borderRadius: '28px'
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            borderRadius: '9999px',
            background: 'rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#38bdf8',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1.25rem'
          }}>
            <i className="fas fa-sparkles"></i> 14-Day Free Trial · Instant Activation
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Transform Your Hotel Operations Today
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
            Experience how TripGzio unifies front desk management, room cleaning workflows, and interactive guest TV streaming into one unified hospitality cloud.
          </p>

          {!submitted ? (
            <form className="cta-form" id="leadForm" onSubmit={handleSubmit} style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '9999px',
              padding: '6px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)'
            }}>
              <input
                type="email"
                className="cta-input"
                placeholder="Enter your business email address..."
                required
                id="leadEmailInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: '0.9rem 1.5rem', color: '#ffffff' }}
              />
              <button 
                type="submit" 
                className="btn btn-accent" 
                id="leadSubmitBtn"
                style={{
                  background: 'linear-gradient(135deg, #00d8ff 0%, #0284c7 100%)',
                  color: '#060e1a',
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(0, 216, 255, 0.4)',
                  borderRadius: '9999px',
                  padding: '0.85rem 2rem'
                }}
              >
                Get Started <i className="fas fa-arrow-right" style={{ marginLeft: '8px' }}></i>
              </button>
            </form>
          ) : (
            <div 
              className="success-message" 
              style={{
                background: 'rgba(37, 99, 235, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                padding: '2.5rem 2rem',
                borderRadius: '20px',
                marginTop: '1.5rem',
                animation: 'fadeIn 0.5s ease-out',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0, 216, 255, 0.15)'
              }}
            >
              <i 
                className="fas fa-check-circle" 
                style={{ 
                  color: '#00d8ff', 
                  fontSize: '2.8rem', 
                  marginBottom: '1rem',
                  display: 'block'
                }}
              ></i>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.4rem' }}>Thank You for Registering!</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Our hotel operations consultant will contact you at <strong style={{ color: '#38bdf8' }}>{email}</strong> within the next 24 hours.
              </p>
              <button 
                type="button" 
                className="btn btn-outline btn-sm" 
                onClick={handleReset}
                style={{
                  margin: '0 auto',
                  borderColor: 'rgba(56, 189, 248, 0.4)',
                  color: '#38bdf8'
                }}
              >
                Submit another email
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}