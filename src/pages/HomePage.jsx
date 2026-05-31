import { useEffect, useState } from "react";

const heroSlides = [
  {
    title: "Minimal Streetwear rooted in meaning",
    subtitle: "Quiet design, Loud intent.",
    src: "/carousel/hero-1.jpeg"
  },
  {
    title: "Peace Hoodie",
    subtitle: "Tailored essentials",
    src: "/carousel/hero-2.jpeg"
  },
  {
    title: "Noir Atelier",
    subtitle: "Hand-finished statement pieces",
    src: "/carousel/hero-3.jpeg"
  }
];

function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const slide = heroSlides[activeSlide];

  return (
    <>
      <div
        className="carousel carousel--hero"
        aria-roledescription="carousel"
        aria-label="AYUB studio featured looks"
      >
        {heroSlides.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt=""
            aria-hidden={index !== activeSlide}
            className={`carousel-image${index === activeSlide ? " is-active" : ""}`}
          />
        ))}
        <div className="carousel-caption" aria-live="polite">
          <p className="carousel-caption-kicker">Featured look</p>
          <p className="carousel-caption-title">{slide.title}</p>
          <p className="carousel-caption-subtitle">{slide.subtitle}</p>
        </div>
        <button type="button" className="carousel-btn prev" onClick={goPrev} aria-label="Previous slide">
          ‹
        </button>
        <button type="button" className="carousel-btn next" onClick={goNext} aria-label="Next slide">
          ›
        </button>
        <div className="carousel-dots">
          {heroSlides.map((item, index) => (
            <button
              key={item.src}
              type="button"
              className={`carousel-dot${index === activeSlide ? " active" : ""}`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${item.title}`}
            />
          ))}
        </div>
      </div>

      <section className="home-intro page-enter" aria-label="Brand introduction">
        <div className="home-intro-grid">
          <div className="home-intro-media">
            <img
              src="/carousel/hero-1.jpeg"
              alt="Model wearing AYUB studio cream hoodie"
              width={1200}
              height={1600}
            />
          </div>
          <div className="home-intro-copy">
            <h1>More than clothing. It's a statement.</h1>
            <p className="section-lead home-intro-lead">Designed to embody calm confidence and clarity. Our signature piece blends meaning with everyday wear.</p>
            <div className="hero-banner home-intro-banner">
              <p>Complimentary styling consultation with your first order.</p>
            </div>
          </div>
        </div>
        <div className="home-intro-cards">
          <div className="card-grid">
            {heroSlides.map((look) => (
              <article key={look.title} className="feature-card">
                <h3>{look.title}</h3>
                <p>{look.subtitle}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
