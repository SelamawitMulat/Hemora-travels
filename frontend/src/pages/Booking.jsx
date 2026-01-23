import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Toast from "../components/Toast";
import "../styles/booking.css";

function Booking() {
  const { getToken, user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    'full-name': user?.name || '',
    email: user?.email || '',
    phone: '',
    category: '',
    destination: '',
    'departure-date': '',
    'return-date': '',
    travelers: 1,
    'travel-class': '',
    payment: '',
    'special-requests': ''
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
      const token = getToken();
      const headers = { "Content-Type": "application/json" };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers,
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (response.ok) {
        setToast({ 
          message: "🎉 Booking submitted successfully! We will contact you soon.", 
          type: "success" 
        });
        setFormData({
          'full-name': user?.name || '',
          email: user?.email || '',
          phone: "",
          category: "",
          destination: "",
          'departure-date': "",
          'return-date': "",
          travelers: 1,
          'travel-class': "",
          payment: "",
          'special-requests': ""
        });
        
        // Redirect to dashboard if logged in, otherwise stay on page
        if (user) {
          setTimeout(() => {
            navigate('/dashboard');
          }, 2000);
        }
      } else {
        setToast({ 
          message: data.error || "Failed to submit booking. Please try again.", 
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
      <section className="booking-hero">
        <div className="booking-hero-content">
          <h2>Book Your Trip!</h2>
          <p>Plan your perfect journey in just a few steps!</p>
        </div>
      </section>

      <section className="booking-section">
        <form className="booking-form" id="booking-form" onSubmit={handleSubmit}>
          <h2>Traveler Details</h2>
          <label htmlFor="full-name">Full Name</label>
          <input 
            type="text" 
            id="full-name" 
            name="full-name" 
            placeholder="John Doe" 
            value={formData['full-name']}
            onChange={handleChange}
            required 
          />
          <label htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="johndoe@example.com" 
            value={formData.email}
            onChange={handleChange}
            required 
          />
          <label htmlFor="phone">Phone Number</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            placeholder="+251 9XXXXXXXX" 
            value={formData.phone}
            onChange={handleChange}
            required 
          />

          <h2>Trip Details</h2>
          <label htmlFor="category">Trip Category</label>
          <select 
            id="category" 
            name="category" 
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="religious">Religious</option>
            <option value="nature">Nature</option>
            <option value="adventure">Adventure</option>
            <option value="historical">Historical</option>
            <option value="cultural">Cultural</option>
            <option value="festivals">Festivals</option>
          </select>

          <label htmlFor="destination">Destination</label>
          <select 
            id="destination" 
            name="destination" 
            value={formData.destination}
            onChange={handleChange}
            required
          >
            <option value="">Select Destination</option>
            <optgroup label="Religious">
              <option value="lalibela">Lalibela</option>
              <option value="lake-tana-monasteries">Lake Tana Monasteries</option>
              <option value="yemrehana-kirstos">Yemrehana Kirstos</option>
              <option value="abune-yemata">Abune Yemata</option>
              <option value="grand-anwar-mosque">Grand Anwar Mosque</option>
              <option value="welete-petros-monastery">Welete Petros Monastery</option>
              <option value="al-nejashi-mosque">Al-Nejashi Mosque</option>
              <option value="daga-estifanos">Daga Estifanos</option>
              <option value="debredamo">Debre Damo</option>
              <option value="debre-libanos">Debre Libanos</option>
              <option value="ura-kidane-mihret">Ura Kidane Mihret</option>
            </optgroup>
            <optgroup label="Nature">
              <option value="lake-tana">Lake Tana</option>
              <option value="ras-dasheen">Ras Dasheen Mountain</option>
              <option value="semien-national-park">Semien Mountains National Park</option>
              <option value="abijiata-shala-lake">Abijiata Shala Lake</option>
              <option value="blue-nile-falls">Blue Nile Falls</option>
              <option value="nechisar-national-park">Nechisar National Park</option>
              <option value="harenna-forest">Harenna Forest</option>
              <option value="danakil-depression">Danakil Depression</option>
              <option value="tiya-stones">Tiya Stones</option>
            </optgroup>
            <optgroup label="Adventure">
              <option value="rift-valley-lakes">Rift Valley Lakes</option>
              <option value="erta-ale-volcano">Erta Ale Volcano</option>
              <option value="bale-trekking">Bale Mountains Trekking</option>
              <option value="omo-valleys">Omo Valleys</option>
              <option value="lake-afrera">Lake Afrera</option>
              <option value="wenchi">Wenchi</option>
              <option value="menz-guassa">Menz Guassa Community</option>
              <option value="derba-escarpment">Derba Escarpment</option>
              <option value="konso-cultural-landscape">Konso Cultural Landscape</option>
              <option value="semien-trekking">Semien Mountains Trekking</option>
            </optgroup>
            <optgroup label="Historical">
              <option value="axum">Axum</option>
              <option value="fassil-ghebbi">Fassil Ghebbi</option>
              <option value="mekakunture">Mekakunture</option>
              <option value="adwa-mountain">Adwa Mountain</option>
              <option value="addis-ababa-university">Addis Ababa University</option>
              <option value="menelik-statue">Statue of Menelik (AA)</option>
              <option value="mekelle">Mekelle</option>
              <option value="gondel-fassilstatue">Gondel Atse Fassil Statue</option>
              <option value="jimma-aba-jifar">Jimma Aba Jifar</option>
            </optgroup>
            <optgroup label="Cultural">
              <option value="ethio-mesob">Ethio Mesob</option>
              <option value="hammer">Hammer</option>
              <option value="gambella-tamale">Gambella (Tamale Community)</option>
              <option value="omo-valley-tribe">Omo Valley Tribe</option>
              <option value="mursi-community">Mursi Community</option>
              <option value="garage-community">Garage Community</option>
              <option value="dize-tribe">Dize Tribe</option>
            </optgroup>
            <optgroup label="Festivals">
              <option value="timket">Timket</option>
              <option value="meskel">Meskel</option>
              <option value="buhe">Buhe</option>
              <option value="enkutatash">Enkutatash</option>
              <option value="irrechaa">Irrechaa</option>
              <option value="ashenda">Ashenda</option>
              <option value="great-ethiopian-run">Great Ethiopian Run</option>
            </optgroup>
          </select>

          <label htmlFor="departure-date">Departure Date</label>
          <input 
            type="date" 
            id="departure-date" 
            name="departure-date" 
            value={formData['departure-date']}
            onChange={handleChange}
            required 
          />
          <label htmlFor="return-date">Return Date</label>
          <input 
            type="date" 
            id="return-date" 
            name="return-date" 
            value={formData['return-date']}
            onChange={handleChange}
          />

          <label htmlFor="travelers">Number of Travelers</label>
          <input 
            type="number" 
            id="travelers" 
            name="travelers" 
            min="1" 
            value={formData.travelers}
            onChange={handleChange}
            required 
          />
          <label htmlFor="travel-class">Travel Class</label>
          <select 
            id="travel-class" 
            name="travel-class" 
            value={formData['travel-class']}
            onChange={handleChange}
            required
          >
            <option value="">Select Class</option>
            <option value="economy">Economy</option>
            <option value="business">Business</option>
          </select>

          <div className="payment-methods">
            <p id="choice">Payment Methods</p>
            <label className="payment-option">
              <input 
                type="radio" 
                name="payment" 
                value="commercial-bank" 
                checked={formData.payment === 'commercial-bank'}
                onChange={handleChange}
                required 
              />
              <span>Commercial Bank</span>
            </label>
            <label className="payment-option">
              <input 
                type="radio" 
                name="payment" 
                value="dashen-bank"
                checked={formData.payment === 'dashen-bank'}
                onChange={handleChange}
              />
              <span>Dashen Bank</span>
            </label>
            <label className="payment-option">
              <input 
                type="radio" 
                name="payment" 
                value="ab-bank"
                checked={formData.payment === 'ab-bank'}
                onChange={handleChange}
              />
              <span>AB Bank</span>
            </label>
            <label className="payment-option">
              <input 
                type="radio" 
                name="payment" 
                value="cooperative-bank"
                checked={formData.payment === 'cooperative-bank'}
                onChange={handleChange}
              />
              <span>Cooperative Bank</span>
            </label>
          </div>

          <h2>Pricing per Traveler</h2>
          <table className="pricing-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Economy (ETB)</th>
                <th>Business (ETB)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Religious</td>
                <td>1500</td>
                <td>2500</td>
              </tr>
              <tr>
                <td>Nature</td>
                <td>2000</td>
                <td>3000</td>
              </tr>
              <tr>
                <td>Adventure</td>
                <td>2500</td>
                <td>4000</td>
              </tr>
              <tr>
                <td>Historical</td>
                <td>1800</td>
                <td>2800</td>
              </tr>
              <tr>
                <td>Cultural</td>
                <td>2200</td>
                <td>3500</td>
              </tr>
              <tr>
                <td>Festivals</td>
                <td>2000</td>
                <td>3000</td>
              </tr>
            </tbody>
          </table>

          <h2>Additional Requests</h2>
          <label htmlFor="special-requests">Special Requests</label>
          <textarea 
            id="special-requests" 
            name="special-requests" 
            placeholder="Dietary preferences, accessibility needs, etc."
            value={formData['special-requests']}
            onChange={handleChange}
          ></textarea>

          <div className="form-buttons">
            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Book Now'}
            </button>
            <button type="reset" onClick={() => {
              setFormData({
                'full-name': '',
                email: '',
                phone: '',
                category: '',
                destination: '',
                'departure-date': '',
                'return-date': '',
                travelers: 1,
                'travel-class': '',
                payment: '',
                'special-requests': ''
              });
              setMessage({ text: '', type: '' });
            }}>Reset Form</button>
          </div>
        </form>
      </section>
      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ message: '', type: '' })}
      />
    </>
  );
}

export default Booking;

