import { Link, useParams } from "react-router-dom";
import "../styles/destinations.css";

const LABELS = {
  religious: "Religious",
  nature: "Nature",
  historical: "Historical",
  adventure: "Adventure / Scenic",
  cultural: "Cultural",
  festival: "Festivals",
};

export default function DestinationCategory() {
  const { category } = useParams();
  const label = LABELS[category] || category;

  return (
    <section className="main-content" style={{ paddingTop: 120 }}>
      <div className="left-column">
        <h2 style={{ color: "#1da1f2", marginBottom: 12 }}>{label} Destinations</h2>
        <p>
          This category page is now handled by React. Next upgrade step would be to make this list fully data-driven
          (served from the backend + database).
        </p>
        <p>
          For now, you can continue by booking a trip or going back to the destinations overview.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12 }}>
          <Link to="/booking" className="btn-primary">
            Book Now
          </Link>
          <Link to="/destinations" className="back-button" style={{ marginLeft: 0 }}>
            Back to Categories
          </Link>
        </div>
      </div>
      <div className="right-column">
        <p style={{ fontWeight: "bold" }}>Coming next:</p>
        <ul style={{ marginTop: 8, paddingLeft: 18, color: "#333" }}>
          <li>Store destinations in the database</li>
          <li>GET /api/destinations?category=...</li>
          <li>Search + filters in React</li>
        </ul>
      </div>
    </section>
  );
}


