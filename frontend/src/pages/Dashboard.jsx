import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/dashboard.css';

function Dashboard() {
  const { user, getToken } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchMyBookings();
  }, [user, navigate]);

  const fetchMyBookings = async () => {
    try {
      const token = getToken();
      const response = await fetch('/api/bookings/my', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'status-confirmed';
      case 'pending': return 'status-pending';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  if (loading) {
    return <div className="dashboard-loading">Loading your bookings...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>My Dashboard</h1>
      <p>Welcome back, {user?.name}!</p>

      <section className="bookings-section">
        <h2>My Bookings</h2>
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <p>You haven't made any bookings yet.</p>
            <button onClick={() => navigate('/booking')} className="btn-primary">
              Book a Trip
            </button>
          </div>
        ) : (
          <div className="bookings-grid">
            {bookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.destination}</h3>
                  <span className={`status-badge ${getStatusColor(booking.status)}`}>
                    {booking.status || 'pending'}
                  </span>
                </div>
                <div className="booking-details">
                  <p><strong>Category:</strong> {booking.category}</p>
                  <p><strong>Travelers:</strong> {booking.travelers}</p>
                  <p><strong>Class:</strong> {booking.travel_class}</p>
                  <p><strong>Departure:</strong> {new Date(booking.departure_date).toLocaleDateString()}</p>
                  {booking.return_date && (
                    <p><strong>Return:</strong> {new Date(booking.return_date).toLocaleDateString()}</p>
                  )}
                  <p><strong>Payment:</strong> {booking.payment}</p>
                  {booking.special_requests && (
                    <p><strong>Special Requests:</strong> {booking.special_requests}</p>
                  )}
                </div>
                <p className="booking-date">
                  Booked on: {new Date(booking.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;

