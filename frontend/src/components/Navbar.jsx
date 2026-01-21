import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/index.css";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isActive = (to) => (location.pathname === to ? "active" : undefined);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <NavLink to="/">
          <img src="/Assets/logo.png" alt="Hemora Travels Logo" />
        </NavLink>
        <h1>Hemora Travels</h1>
      </div>

      {/* Keep checkbox-based hamburger so your existing CSS still works */}
      <input type="checkbox" id="menu-toggle" />
      <label htmlFor="menu-toggle" className="hamburger" aria-label="Menu">
        <i className="fas fa-bars" />
      </label>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className={isActive("/")}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/destinations" className={isActive("/destinations")}>
            Destinations
          </NavLink>
        </li>
        <li>
          <NavLink to="/booking" className={isActive("/booking")}>
            Book Now
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={isActive("/contact")}>
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={isActive("/about")}>
            About Us
          </NavLink>
        </li>
        {user ? (
          <>
            <li>
              <NavLink to={user.role === 'admin' ? '/admin' : '/dashboard'}>
                {user.role === 'admin' ? 'Admin' : 'Dashboard'}
              </NavLink>
            </li>
            <li>
              <button onClick={handleLogout} className="nav-logout-btn">
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login">Login</NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}


