import { Link } from "react-router-dom";
import "../styles/about.css";

function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero-content">
          <h2>About Hemora Travels</h2>
          <p>Discover who we are, what we stand for, and why we love creating unforgettable journeys.</p>
        </div>
      </section>

      <section className="about-content">
        <div className="about-block">
          <i className="fas fa-users fa-2x"></i>
          <h3>Who We Are</h3>
          <p>
            Hemora Travels is a passionate and customer-focused travel agency dedicated 
            to showcasing the beauty, culture, and hidden treasures of Ethiopia. 
            We believe that travel is more than just visiting places—it's about creating 
            meaningful experiences, discovering new perspectives, and building 
            unforgettable memories. With a commitment to quality service and a love 
            for adventure, Hemora Travels has become a trusted partner for travelers 
            who seek comfort, safety, and inspiration.
          </p>
        </div>

        <div className="about-block">
          <i className="fas fa-bullseye fa-2x"></i>
          <h3>Our Mission</h3>
          <p>
            Our mission is to make travel simple, affordable, and memorable for everyone. 
            We strive to deliver exceptional travel experiences by offering carefully 
            planned tours, reliable customer service, and personalized assistance that 
            meets the unique needs of every traveler. At Hemora Travels, we want every 
            journey to be smooth, joyful, and culturally enriching.
          </p>
        </div>

        <div className="about-block">
          <i className="fas fa-eye fa-2x"></i>
          <h3>Our Vision</h3>
          <p>
            Our vision is to become Ethiopia's most trusted and innovative travel agency, 
            known for creating meaningful journeys that connect people with culture, 
            nature, and adventure. We aim to inspire travelers, strengthen Ethiopia's 
            tourism industry, and build long-lasting relationships through honesty, 
            quality, and passion for exploration.
          </p>
        </div>

        <div className="about-block">
          <i className="fas fa-history fa-2x"></i>
          <h3>Our History</h3>
          <p>
            Hemora Travels was founded in 2025 with a simple dream—to help people explore Ethiopia 
            effortlessly and confidently. What started as a small local idea grew into a 
            professional travel agency that proudly serves travelers from different 
            regions and backgrounds. Over the years, we have expanded our services, built 
            strong partnerships, and developed unique tour packages that highlight the 
            most beautiful destinations in Ethiopia.
          </p>
        </div>
      </section>

      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-container">
          <div className="value-box">
            <i className="fas fa-handshake fa-3x"></i>
            <h3>Integrity</h3>
            <p>We conduct all operations with honesty, fairness, and transparency.</p>
          </div>
          <div className="value-box">
            <i className="fas fa-user-friends fa-3x"></i>
            <h3>Customer Focus</h3>
            <p>We put our clients first, ensuring every journey is enjoyable and stress-free.</p>
          </div>
          <div className="value-box">
            <i className="fas fa-users fa-3x"></i>
            <h3>Teamwork</h3>
            <p>Collaboration and support are key to delivering excellent travel experiences.</p>
          </div>
          <div className="value-box">
            <i className="fas fa-award fa-3x"></i>
            <h3>Excellence</h3>
            <p>We strive for the highest quality in every service we provide.</p>
          </div>
          <div className="value-box">
            <i className="fas fa-lightbulb fa-3x"></i>
            <h3>Innovation</h3>
            <p>We continuously improve and innovate to create unique travel experiences.</p>
          </div>
          <div className="value-box">
            <i className="fas fa-hand-paper fa-3x"></i>
            <h3>Respect</h3>
            <p>We honor cultural diversity and respect the communities we work with.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
        <h2>Why Choose Hemora Travels?</h2>
        <div className="why-container">
          <div className="why-box">
            <i className="fas fa-headset fa-3x"></i>
            <h3>24/7 Customer Support</h3>
            <p>We are always available to assist before, during, and after your trip.</p>
          </div>
          <div className="why-box">
            <i className="fas fa-wallet fa-3x"></i>
            <h3>Affordable Packages</h3>
            <p>We offer budget-friendly travel experiences without compromising quality.</p>
          </div>
          <div className="why-box">
            <i className="fas fa-user-tie fa-3x"></i>
            <h3>Professional Service</h3>
            <p>Our team consists of trained and experienced travel professionals.</p>
          </div>
          <div className="why-box">
            <i className="fas fa-map-marked-alt fa-3x"></i>
            <h3>Local Expertise</h3>
            <p>We know Ethiopia inside out and create authentic travel experiences.</p>
          </div>
          <div className="why-box">
            <i className="fas fa-sync-alt fa-3x"></i>
            <h3>Flexible Plans</h3>
            <p>Our packages can be customized to fit your schedule and preferences.</p>
          </div>
          <div className="why-box">
            <i className="fas fa-shield-alt fa-3x"></i>
            <h3>Safety First</h3>
            <p>We prioritize the safety and comfort of all travelers on every tour.</p>
          </div>
        </div>
      </section>

      <section className="milestones-section">
        <h2>Our Achievements</h2>
        <div className="milestones-container">
          <div className="milestone">
            <i className="fas fa-users fa-3x"></i>
            <h3>500+</h3>
            <p>Travelers Served</p>
          </div>
          <div className="milestone">
            <i className="fas fa-route fa-3x"></i>
            <h3>50+</h3>
            <p>Tour Packages Offered</p>
          </div>
          <div className="milestone">
            <i className="fas fa-handshake fa-3x"></i>
            <h3>20+</h3>
            <p>Local Partners</p>
          </div>
          <div className="milestone">
            <i className="fas fa-smile fa-3x"></i>
            <h3>100%</h3>
            <p>Satisfied Customers</p>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-container">
          <div className="testimonial">
            <p>"Hemora Travels gave us an unforgettable tour of Lalibela. Highly recommended!"</p>
            <h4>- Sara T.</h4>
          </div>
          <div className="testimonial">
            <p>"Professional, reliable, and fun. Our family trip was amazing!"</p>
            <h4>- Michael D.</h4>
          </div>
          <div className="testimonial">
            <p>"Great guides and excellent service. Will travel again!"</p>
            <h4>- Amanuel K.</h4>
          </div>
          <div className="testimonial">
            <p>"Affordable packages and top-notch experiences. Loved every moment!"</p>
            <h4>- Hana T.</h4>
          </div>
          <div className="testimonial">
            <p>"The team made our trip smooth and stress-free. Highly recommend Hemora!"</p>
            <h4>- Tesfaye M.</h4>
          </div>
          <div className="testimonial">
            <p>"Amazing customer support and local expertise. Five stars!"</p>
            <h4>- Helen G.</h4>
          </div>
        </div>
      </section>

      <section className="awards-section">
        <h2>Our Awards & Recognition</h2>
        <div className="awards-container">
          <div className="award">
            <i className="fas fa-trophy fa-3x"></i>
            <p>Best Local Travel Agency 2025</p>
          </div>
          <div className="award">
            <i className="fas fa-medal fa-3x"></i>
            <p>Top Customer Service Award 2025</p>
          </div>
          <div className="award">
            <i className="fas fa-award fa-3x"></i>
            <p>Excellence in Tourism Innovation</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready for Your Next Adventure?</h2>
        <p>Let Hemora Travels guide you through the most beautiful destinations in Ethiopia.</p>
        <div className="cta-buttons">
          <Link to="/contact" className="btn-primary">Contact Us</Link>
          <Link to="/destinations" className="btn-secondary">Explore</Link>
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-container">
          <div className="team-card">
            <img src="/Assets/Team/hemen.jpg" alt="Team Member Photo" />
            <h3>Hemen M.</h3>
            <p>Founder & CEO</p>
          </div>
          <div className="team-card">
            <img src="/Assets/Team/Abriham.jpg" alt="Team Member Photo" />
            <h3>Abriham M.</h3>
            <p>Operations Manager</p>
          </div>
          <div className="team-card">
            <img src="/Assets/Team/John.jpg" alt="Team Member Photo" />
            <h3>John B.</h3>
            <p>Tour Coordinator</p>
          </div>
        </div>
      </section>
      <Link to="/destinations" className="back-button">Back</Link>
    </>
  );
}

export default About;

