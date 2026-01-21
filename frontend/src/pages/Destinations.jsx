import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/destinations.css";

function Destinations() {
  useEffect(() => {
    // Smooth scroll for category buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Add visual feedback
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
          btn.style.transform = '';
        }, 150);
      });
    });
  }, []);

  return (
    <>
      <section className="dest-header-text">
        <h1>Explore Ethiopia's Wonders</h1>
        <p>Land of origins — history, wildlife, culture & breathtaking landscapes.</p>
      </section>

      <section className="video-section">
        <video id="dest-video" controls autoPlay muted loop>
          <source src="/Assets/ethiopia.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>

      <section className="main-content">
        <div className="left-column">
          <p>
            Ethiopia is a land of diverse landscapes, ancient history, and vibrant culture. 
            Our destinations cover every corner of this beautiful country, from towering mountains to serene lakes and bustling cities. 
          </p>
          <p>
            Discover religious sites that have stood for centuries, historical monuments that tell stories of ancient civilizations, and natural wonders that will take your breath away. 
          </p>
          <p>
            Whether you are an adventurer seeking thrilling experiences or a culture enthusiast wanting to learn about traditions, our carefully curated destinations have something for everyone.        
          </p>
          <p>
            Plan your trip with ease and explore Ethiopia's festivals, landscapes, and heritage sites with our comprehensive guides and collections of beautiful locations.
          </p>
          <p> 
            Click on a category to begin your journey and explore destinations tailored to your interests.  
          </p>
        </div>
        <div className="right-column">
          <Link to="/destinations/religious" className="category-btn" data-category="religious">Religious</Link>
          <Link to="/destinations/nature" className="category-btn" data-category="nature">Nature</Link>
          <Link to="/destinations/historical" className="category-btn" data-category="historical">Historical</Link>
          <Link to="/destinations/adventure" className="category-btn" data-category="adventure">Adventure / Scenic</Link>
          <Link to="/destinations/cultural" className="category-btn" data-category="cultural">Cultural</Link>
          <Link to="/destinations/festival" className="category-btn" data-category="festival">Festivals</Link>
        </div>
      </section>

      <section className="booking-summary">
        <div className="container">
          <h2>How to Book Your Trip</h2>
          <p>Planning your adventure is simple! Follow these easy steps:</p>
          
          <div className="booking-steps">
            <div className="step">
              <i className="fas fa-map-marker-alt fa-2x"></i>
              <h3>Choose Destination</h3>
              <p>Pick the Ethiopian destination you want to explore.</p>
            </div>
            <div className="step">
              <i className="far fa-calendar-alt fa-2x"></i>
              <h3>Select Dates</h3>
              <p>Choose travel dates that suit your schedule.</p>
            </div>
            <div className="step">
              <i className="fas fa-check-circle fa-2x"></i>
              <h3>Confirm & Pay</h3>
              <p>Review your details and secure your booking online.</p>
            </div>
          </div>
          <Link to="/booking" className="btn-primary">Learn More & Book Now</Link>
        </div>
      </section>

      <Link to="/" className="back-button">Back</Link>
    </>
  );
}

export default Destinations;

