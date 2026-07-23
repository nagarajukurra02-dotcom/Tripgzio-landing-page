import { useState, useEffect, useRef } from 'react';

interface Testimonial {
  id: number;
  title: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef<number | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      title: '"TripGzio system has breadth and depth"',
      quote: '"All the PMSs we tried proved to be too difficult to learn and master! Finding TripGzio one afternoon, I realized we were onto something. The system offers many smart features which a small property needs, and the room TV casting is a hit with guests."',
      author: 'Angelo Tselentis',
      role: 'Owner, Faros Suites (Greece)',
      rating: 5
    },
    {
      id: 2,
      title: '"Switched from freeware legacy system to TripGzio"',
      quote: '"We wanted to move on to a cloud-based, simple, and agile solution with round-the-clock support. The PMS has helped us get easy access to our business data anytime, from anywhere, and the guest self-checkout from screens cut desk lines by 40%."',
      author: 'Amin Jamal',
      role: 'Owner, Regency Grand Suites (Philippines)',
      rating: 5
    },
    {
      id: 3,
      title: '"Remote management and casting works beautifully"',
      quote: '"I live in Argentina and the hotel is located in Brazil. Now, I can access the system using TripGzio\'s Mobile Companion App from anywhere. Housekeeping syncs with room TV systems immediately. Truly state-of-the-art!"',
      author: 'Eduardo Rodriguez',
      role: 'Director, La Alhambra Apart Hotel (Brazil)',
      rating: 5
    }
  ];

  const startTimer = () => {
    stopTimer();
    timerRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 7000);
  };

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [testimonials.length]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
    startTimer(); // reset the timer
  };

  return (
    <section 
      className="section section-light" 
      style={{ backgroundColor: '#f1f5f9', borderTop: '1px solid var(--border-light)' }} 
      id="testimonials"
    >
      <div className="container text-center">
        <h2 className="section-title">Hear from Our Happy Customers</h2>
        <p className="section-subtitle max-w-xl">
          Boutique hotels, luxury resorts, and apartments trust TripGzio to coordinate check-ins and power guest entertainment.
        </p>

        <div 
          className="testimonials-wrapper" 
          id="testimonialsCarousel"
          onMouseEnter={stopTimer}
          onMouseLeave={startTimer}
        >
          <div 
            className="testimonial-slides"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {testimonials.map((testi) => (
              <div 
                key={testi.id} 
                className={`testimonial-slide ${testimonials[currentSlide].id === testi.id ? 'active' : ''}`}
                id={`slide${testi.id}`}
              >
                <div className="testi-card">
                  <div className="quote-icon">
                    <i className="fas fa-quote-left"></i>
                  </div>
                  <div className="testi-stars">
                    {Array.from({ length: testi.rating }).map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                  <h4 className="testi-title">{testi.title}</h4>
                  <p className="testi-quote">{testi.quote}</p>
                  <div className="testi-author">
                    <span className="author-name">{testi.author}</span>
                    <span className="author-role">{testi.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator-dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
                aria-label={`Slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
