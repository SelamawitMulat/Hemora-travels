import { useState } from "react";
import { Link } from "react-router-dom";
import Toast from "../components/Toast";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setToast({ message: '', type: '' });

    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.ok) {
        setToast({ 
          message: "✅ Message sent successfully! We will get back to you soon.", 
          type: "success" 
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setToast({ 
          message: data.error || "Failed to send message. Please try again.", 
          type: "error" 
        });
      }
    } catch (error) {
      setToast({ 
        message: "Network error. Please check your connection and try again.", 
        type: "error" 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="contact-hero">
        <h1>Contact Hemora Travels</h1>
        <p>Have questions or need assistance? Get in touch with us.</p>
      </section>

      <section className="contact-form">
        <h2>Send Us a Message</h2>
        <form id="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name}
            onChange={handleChange}
            required 
          />
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          <label htmlFor="message">Message</label>
          <textarea 
            id="message" 
            name="message" 
            placeholder="Write your message..." 
            rows="5" 
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </section>

      <section className="contact-info">
        <h2>Contact Information</h2>
        <p><strong>Phone:</strong> +251 914404635</p>
        <p><strong>Email:</strong> info@hemoratravels.com</p>
        <p><strong>Address:</strong> Addis Ababa, Ethiopia</p>
      </section>

      <section className="contact-map">
        <h2>Our Location</h2>
        <iframe   
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.3080323348195!2d38.7586732!3d9.035640100000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8f605ead163b%3A0x50c9b46d3b35b89!2sAdwa%20St%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1764661756110!5m2!1sen!2set"   
          width="100%"   
          height="450"   
          style={{border:0}}   
          allowFullScreen=""   
          loading="lazy"   
          referrerPolicy="no-referrer-when-downgrade"
          title="Hemora Travels Location"
        >
        </iframe>
      </section>

      <Link to="/destinations" className="back-button">Back</Link>
      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ message: '', type: '' })}
      />
    </>
  );
}

export default Contact;

