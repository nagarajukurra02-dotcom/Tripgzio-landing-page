interface DemoFormProps {
  onOpenModal?: () => void;
}

export default function DemoForm({ onOpenModal }: DemoFormProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenModal) {
      onOpenModal();
    } else {
      window.dispatchEvent(new CustomEvent('open-free-trial-modal'));
    }
  };

  return (
    <section className="section section-dark" id="demo-form" style={{ paddingTop: '5rem', paddingBottom: '5.5rem' }}>
      <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
        <div style={{
          background: 'linear-gradient(135deg, #0d1e38 0%, #060e1a 100%)',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          boxShadow: '0 25px 50px -12px rgba(2, 6, 23, 0.8), 0 0 35px rgba(37, 99, 235, 0.15)',
          borderRadius: '32px',
          padding: '4rem 2.5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle background glow effect */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '450px',
            height: '350px',
            background: 'radial-gradient(circle, rgba(0, 216, 255, 0.15) 0%, rgba(37, 99, 235, 0) 70%)',
            pointerEvents: 'none'
          }}></div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            borderRadius: '9999px',
            background: 'rgba(37, 99, 235, 0.15)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#38bdf8',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1.25rem'
          }}>
            <i className="fas fa-sparkles" style={{ color: '#00d8ff' }}></i> 14-Day Full Access Free Trial - Instant Activation
          </div>

          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: '1rem',
            letterSpacing: '-0.025em',
            lineHeight: 1.2
          }}>
            Ready to Transform Your Hotel Operations?
          </h2>
          <p style={{
            color: '#94a3b8',
            fontSize: '1.1rem',
            maxWidth: '640px',
            margin: '0 auto 2.5rem',
            lineHeight: '1.6'
          }}>
            Join forward-thinking hotels and boutique resorts streamlining front desk management, room cleaning workflows, and smart guest TV streaming with TripGzio.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <button
              type="button"
              id="ctaOpenTrialBtn"
              onClick={handleClick}
              style={{
                background: 'linear-gradient(135deg, #00d8ff 0%, #0284c7 100%)',
                color: '#060e1a',
                fontWeight: 700,
                fontSize: '1.1rem',
                border: 'none',
                borderRadius: '9999px',
                padding: '1.1rem 3.2rem',
                boxShadow: '0 8px 30px rgba(0, 216, 255, 0.45)',
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              Start 14-Day Free Trial <i className="fas fa-arrow-right"></i>
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              color: '#64748b',
              fontSize: '0.85rem',
              marginTop: '0.5rem',
              flexWrap: 'wrap'
            }}>
              <span><i className="fas fa-check" style={{ color: '#00d8ff', marginRight: '6px' }}></i> No credit card required</span>
              <span><i className="fas fa-check" style={{ color: '#00d8ff', marginRight: '6px' }}></i> Instant cloud setup</span>
              <span><i className="fas fa-check" style={{ color: '#00d8ff', marginRight: '6px' }}></i> 24/7 dedicated support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
