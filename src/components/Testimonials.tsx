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
      title: '"TripGzio transformed our front desk and in-room guest experience"',
      quote: '"We evaluated multiple legacy PMS products, but they were overly complex and lacked modern guest features. Discovering TripGzio gave us a seamless cloud front desk and in-room smart TV casting that our guests praise in every review."',
      author: 'Marcus Sterling',
      role: 'General Manager, Aetheria Boutique Suites (Greece)',
      rating: 5
    },
    {
      id: 2,
      title: '"Replaced our legacy software with an agile cloud solution"',
      quote: '"We wanted a fast, cloud-native platform with 24/7 priority support. TripGzio gives us real-time access to operational data from anywhere, while express TV self-checkout reduced front desk queues by over 40% during morning checkouts."',
      author: 'David Vance',
      role: 'Managing Director, Solaria Luxury Hotel (Singapore)',
      rating: 5
    },
    {
      id: 3,
      title: '"Effortless remote multi-property oversight and smart TV sync"',
      quote: '"Managing properties across borders is effortless with the TripGzio Mobile Companion App. Room cleaning updates and smart TV welcome screens synchronize instantly. It has elevated our entire resort hospitality benchmark."',
      author: 'Carlos Mendoza',
      role: 'Operations Director, Palacio Real Resort (Brazil)',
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
        <h2 className="section-title">Trusted by Leading Hoteliers & Resort Managers</h2>
        <p className="section-subtitle max-w-xl">
          Discover how hospitality leaders use TripGzio to streamline front desk operations and deliver exceptional guest experiences.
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
