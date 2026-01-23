import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import '../styles/admin.css';

function AdminDashboard() {
  const { user, getToken } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const [toast, setToast] = useState({ message: '', type: '' });
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    const token = getToken();
    try {
      const [bookingsRes, contactsRes] = await Promise.all([
        fetch('/api/bookings', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/contacts', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);
      const bookingsData = await bookingsRes.json();
      const contactsData = await contactsRes.json();
      if (bookingsData.success) setBookings(bookingsData.data);
      if (contactsData.success) setContacts(contactsData.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingStatus = async (id, status) => {
    const token = getToken();
    try {
      const response = await fetch(`/api/bookings/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const data = await response.json();
      if (data.success) {
        setToast({ 
          message: `Booking status updated to ${status} successfully!`, 
          type: 'success' 
        });
        fetchData();
      } else {
        setToast({ 
          message: data.error || 'Failed to update status', 
          type: 'error' 
        });
      }
    } catch (error) {
      setToast({ 
        message: 'Error updating status. Please try again.', 
        type: 'error' 
      });
      console.error('Error updating status:', error);
    }
  };

  const deleteContact = async (id) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }
    
    const token = getToken();
    try {
      const response = await fetch(`/api/contacts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        setToast({ 
          message: 'Contact deleted successfully!', 
          type: 'success' 
        });
        fetchData();
      } else {
        setToast({ 
          message: 'Failed to delete contact', 
          type: 'error' 
        });
      }
    } catch (error) {
      setToast({ 
        message: 'Error deleting contact. Please try again.', 
        type: 'error' 
      });
      console.error('Error deleting contact:', error);
    }
  };

  if (loading) {
    return <div className="admin-loading">Loading admin dashboard...</div>;
  }

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.name} (Admin)</p>

      <div className="admin-tabs">
        <button 
          className={activeTab === 'bookings' ? 'active' : ''}
          onClick={() => setActiveTab('bookings')}
        >
          Bookings ({bookings.length})
        </button>
        <button 
          className={activeTab === 'contacts' ? 'active' : ''}
          onClick={() => setActiveTab('contacts')}
        >
          Contacts ({contacts.length})
        </button>
      </div>

      {activeTab === 'bookings' && (
        <section className="admin-section">
          <h2>All Bookings</h2>
          {bookings.length === 0 ? (
            <p>No bookings yet.</p>
          ) : (
            <div className="admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Destination</th>
                    <th>Category</th>
                    <th>Travelers</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(booking => (
                    <tr 
                      key={booking.id} 
                      className="booking-row"
                      onClick={() => setSelectedBooking(booking)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{booking.id}</td>
                      <td>{booking.full_name}</td>
                      <td>{booking.email}</td>
                      <td>{booking.destination}</td>
                      <td>{booking.category}</td>
                      <td>{booking.travelers}</td>
                      <td>
                        <select
                          value={booking.status || 'pending'}
                          onChange={(e) => {
                            e.stopPropagation();
                            updateBookingStatus(booking.id, e.target.value);
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className={`status-select ${booking.status || 'pending'}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <button 
                          className="btn-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            updateBookingStatus(booking.id, 'cancelled');
                          }}
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {activeTab === 'contacts' && (
        <section className="admin-section">
          <h2>All Contact Messages</h2>
          {contacts.length === 0 ? (
            <p>No contact messages yet.</p>
          ) : (
            <div className="contacts-list">
              {contacts.map(contact => (
                <div key={contact.id} className="contact-card">
                  <div className="contact-header">
                    <h3>{contact.name}</h3>
                    <button 
                      className="btn-danger btn-small"
                      onClick={() => deleteContact(contact.id)}
                    >
                      Delete
                    </button>
                  </div>
                  <p><strong>Email:</strong> {contact.email}</p>
                  <p><strong>Message:</strong> {contact.message}</p>
                  <p className="contact-date">
                    {new Date(contact.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Booking Details</h2>
              <button className="modal-close" onClick={() => setSelectedBooking(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="booking-detail-grid">
                <div className="detail-section">
                  <h3>Booking Information</h3>
                  <div className="detail-item">
                    <span className="detail-label">Booking ID:</span>
                    <span className="detail-value">#{selectedBooking.id}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Status:</span>
                    <span className={`detail-value status-badge ${selectedBooking.status || 'pending'}`}>
                      {selectedBooking.status || 'pending'}
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Created:</span>
                    <span className="detail-value">
                      {new Date(selectedBooking.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Traveler Information</h3>
                  <div className="detail-item">
                    <span className="detail-label">Full Name:</span>
                    <span className="detail-value">{selectedBooking.full_name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">
                      <a href={`mailto:${selectedBooking.email}`}>{selectedBooking.email}</a>
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">
                      <a href={`tel:${selectedBooking.phone}`}>{selectedBooking.phone}</a>
                    </span>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Trip Details</h3>
                  <div className="detail-item">
                    <span className="detail-label">Category:</span>
                    <span className="detail-value">{selectedBooking.category}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Destination:</span>
                    <span className="detail-value">{selectedBooking.destination}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Travelers:</span>
                    <span className="detail-value">{selectedBooking.travelers}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Travel Class:</span>
                    <span className="detail-value">{selectedBooking.travel_class}</span>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Dates</h3>
                  <div className="detail-item">
                    <span className="detail-label">Departure Date:</span>
                    <span className="detail-value">
                      {new Date(selectedBooking.departure_date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                  {selectedBooking.return_date && (
                    <div className="detail-item">
                      <span className="detail-label">Return Date:</span>
                      <span className="detail-value">
                        {new Date(selectedBooking.return_date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  )}
                </div>

                <div className="detail-section">
                  <h3>Payment & Additional Info</h3>
                  <div className="detail-item">
                    <span className="detail-label">Payment Method:</span>
                    <span className="detail-value">{selectedBooking.payment}</span>
                  </div>
                  {selectedBooking.special_requests && (
                    <div className="detail-item full-width">
                      <span className="detail-label">Special Requests:</span>
                      <span className="detail-value">{selectedBooking.special_requests}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <select
                value={selectedBooking.status || 'pending'}
                onChange={(e) => {
                  updateBookingStatus(selectedBooking.id, e.target.value);
                  setSelectedBooking({ ...selectedBooking, status: e.target.value });
                }}
                className={`status-select ${selectedBooking.status || 'pending'}`}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <button 
                className="btn-danger"
                onClick={() => {
                  updateBookingStatus(selectedBooking.id, 'cancelled');
                  setSelectedBooking({ ...selectedBooking, status: 'cancelled' });
                }}
              >
                Cancel Booking
              </button>
              <button 
                className="btn-secondary"
                onClick={() => setSelectedBooking(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ message: '', type: '' })}
      />
    </div>
  );
}

export default AdminDashboard;

