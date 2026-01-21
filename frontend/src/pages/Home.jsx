import { Link } from "react-router-dom";
import "../styles/index.css";

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Hemora Travels</h1>
          <h2>Discover breathtaking destinations across Ethiopia!</h2>
          <Link to="/destinations" className="btn">
            Explore Now
          </Link>
        </div>
      </section>

      <section className="destinations">
        <h2 className="section-title">Popular Destinations</h2>
        <div className="destination-grid">
          <div className="card">
            <img src="/Assets/Lalibela.jpeg" alt="Lalibela Church" />
            <h3>Lalibela</h3>
            <p>Explore the famous rock-hewn churches.</p>
          </div>
          <div className="card">
            <img src="/Assets/Aksum.jpeg" alt="Aksum Monument" />
            <h3>Axum</h3>
            <p>Discover the ancient obelisks and rich history</p>
          </div>
          <div className="card">
            <img src="/Assets/Erta Ale.jpeg" alt="Erta Ale" />
            <h3>Erta Ale</h3>
            <p>A continuously active shield volcano in the Afar Region of Ethiopia</p>
          </div>
          <div className="card">
            <img src="/Assets/Gonder.jpeg" alt="Gonder castle" />
            <h3>Gonder (Fassiledes castle)</h3>
            <p>Visit Gondar, the "Camelot of Africa", Ethiopia's capital 1636-1684.</p>
          </div>
          <div className="card">
            <img src="/Assets/Lake Tana.jpeg" alt="Lake Tana" />
            <h3>Lake Tana</h3>
            <p>The beautiful lake in Bahirdar, Amhara region of Ethiopia</p>
          </div>
          <div className="card">
            <img src="/Assets/Semien Mountain National Park.jpeg" alt="Semien National Park" />
            <h3>Semien Mountain National Park</h3>
            <p>A place of dramatic landscapes, high-altitude trekking, and endemic wildlife.</p>
          </div>
        </div>
      </section>

      <section className="testimonals">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="testimonals-grid">
          <div className="testimonal">
            <p>Hemora Travels made our trip unforgettable!</p>
            <h4>-Sara T.</h4>
          </div>
          <div className="testimonal">
            <p>Excellent service and beautiful destinations!</p>
            <h4>-Michael A.</h4>
          </div>
          <div className="testimonal">
            <p>I'm very proud to have agencies like you in Ethiopia. Keep the good deed!</p>
            <h4>-Hemen Mulat</h4>
          </div>
        </div>
      </section>

      <section className="services">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="service-grid">
          <div className="service-box">
            <i className="fa-solid fa-wallet service-icon" />
            <h3>Affordable Packages</h3>
            <p>We offer budget-friendly travel experiences.</p>
          </div>
          <div className="service-box">
            <i className="fa-solid fa-map-location-dot service-icon" />
            <h3>Trusted Guides</h3>
            <p>Local guides with years of experience.</p>
          </div>
          <div className="service-box">
            <i className="fa-solid fa-headset service-icon" />
            <h3>24/7 Support</h3>
            <p>Your adventure is our priority anytime.</p>
          </div>
        </div>
      </section>

      <section className="booking-summary">
        <div className="container">
          <h2>How to Book Your Trip</h2>
          <p>Planning your adventure is simple! Follow these easy steps:</p>

          <div className="booking-steps">
            <div className="step">
              <i className="fas fa-map-marker-alt fa-2x" />
              <h3>Choose Destination</h3>
              <p>Pick the Ethiopian destination you want to explore.</p>
            </div>
            <div className="step">
              <i className="far fa-calendar-alt fa-2x" />
              <h3>Select Dates</h3>
              <p>Choose travel dates that suit your schedule.</p>
            </div>
            <div className="step">
              <i className="fas fa-check-circle fa-2x" />
              <h3>Confirm & Pay</h3>
              <p>Review your details and secure your booking online.</p>
            </div>
          </div>

          <Link to="/booking" className="btn-primary">
            Learn More &amp; Book Now
          </Link>
        </div>
      </section>
    </>
  );
}


