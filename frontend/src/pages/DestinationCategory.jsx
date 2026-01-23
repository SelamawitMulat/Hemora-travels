import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import "../styles/destinations.css";

const LABELS = {
  religious: "Religious",
  nature: "Nature",
  historical: "Historical",
  adventure: "Adventure / Scenic",
  cultural: "Cultural",
  festival: "Festivals",
};

const DESTINATIONS = {
  religious: [
    { name: "Lalibela", description: "Rock-hewn churches, a UNESCO World Heritage site" },
    { name: "Lake Tana Monasteries", description: "Ancient monasteries on islands in Lake Tana" },
    { name: "Yemrehana Kirstos", description: "Beautiful 11th-century church built in a cave" },
    { name: "Abune Yemata", description: "Stunning cliff-top church accessible by climbing" },
    { name: "Grand Anwar Mosque", description: "Historic mosque in Addis Ababa" },
    { name: "Welete Petros Monastery", description: "Peaceful monastery with rich history" },
    { name: "Al-Nejashi Mosque", description: "First mosque in Ethiopia, built in 615 AD" },
    { name: "Daga Estifanos", description: "Monastery on an island in Lake Tana" },
    { name: "Debre Damo", description: "Ancient monastery accessible only by rope" },
    { name: "Debre Libanos", description: "Important monastery and pilgrimage site" },
    { name: "Ura Kidane Mihret", description: "Colorful monastery on Lake Tana" },
  ],
  nature: [
    { name: "Lake Tana", description: "Ethiopia's largest lake, source of the Blue Nile" },
    { name: "Ras Dashen Mountain", description: "Highest peak in Ethiopia at 4,550m" },
    { name: "Semien Mountains National Park", description: "UNESCO World Heritage site with stunning peaks" },
    { name: "Abijiata Shala Lake", description: "Beautiful twin lakes in the Rift Valley" },
    { name: "Blue Nile Falls", description: "Spectacular waterfall known as 'Tis Abay'" },
    { name: "Nechisar National Park", description: "Diverse wildlife and scenic landscapes" },
    { name: "Harenna Forest", description: "Lush cloud forest in the Bale Mountains" },
    { name: "Danakil Depression", description: "One of the hottest places on Earth with unique landscapes" },
    { name: "Tiya Stones", description: "Ancient stelae field, UNESCO World Heritage site" },
  ],
  historical: [
    { name: "Axum", description: "Ancient capital with obelisks and ruins" },
    { name: "Fassil Ghebbi", description: "Royal enclosure in Gondar, UNESCO site" },
    { name: "Mekakunture", description: "Archaeological site with ancient artifacts" },
    { name: "Adwa Mountain", description: "Historic battle site from 1896" },
    { name: "Addis Ababa University", description: "Historic institution and museum" },
    { name: "Statue of Menelik", description: "Monument to Emperor Menelik II in Addis Ababa" },
    { name: "Mekelle", description: "City with rich historical significance" },
    { name: "Gondel Atse Fassil Statue", description: "Historic monument in Gondar" },
    { name: "Jimma Aba Jifar", description: "Historic palace and cultural site" },
  ],
  adventure: [
    { name: "Rift Valley Lakes", description: "Chain of beautiful lakes perfect for adventure" },
    { name: "Erta Ale Volcano", description: "Active volcano with a permanent lava lake" },
    { name: "Bale Mountains Trekking", description: "Challenging trek through diverse landscapes" },
    { name: "Omo Valleys", description: "Remote valleys with unique cultures" },
    { name: "Lake Afrera", description: "Salt lake in the Danakil Depression" },
    { name: "Wenchi", description: "Crater lake perfect for hiking and adventure" },
    { name: "Menz Guassa Community", description: "Community conservation area for trekking" },
    { name: "Derba Escarpment", description: "Stunning cliff views and hiking trails" },
    { name: "Konso Cultural Landscape", description: "UNESCO site with terraced hills" },
    { name: "Semien Mountains Trekking", description: "World-class trekking destination" },
  ],
  cultural: [
    { name: "Ethio Mesob", description: "Traditional Ethiopian dining experience" },
    { name: "Hammer Tribe", description: "Experience the culture of the Hammer people" },
    { name: "Gambella (Tamale Community)", description: "Diverse cultural communities" },
    { name: "Omo Valley Tribe", description: "Rich cultural heritage of Omo Valley" },
    { name: "Mursi Community", description: "Famous for lip plates and traditional culture" },
    { name: "Garage Community", description: "Unique cultural practices and traditions" },
    { name: "Dize Tribe", description: "Traditional lifestyle and customs" },
  ],
  festival: [
    { name: "Timket", description: "Epiphany celebration, one of Ethiopia's biggest festivals" },
    { name: "Meskel", description: "Finding of the True Cross celebration" },
    { name: "Buhe", description: "Religious festival with traditional celebrations" },
    { name: "Enkutatash", description: "Ethiopian New Year celebration" },
    { name: "Irrechaa", description: "Thanksgiving festival of the Oromo people" },
    { name: "Ashenda", description: "Colorful festival in Tigray region" },
    { name: "Great Ethiopian Run", description: "Annual international running event" },
  ],
};

const CATEGORY_DESCRIPTIONS = {
  religious: "Discover Ethiopia's ancient religious sites, from the rock-hewn churches of Lalibela to the peaceful monasteries on Lake Tana. These sacred places offer a glimpse into centuries of faith and tradition.",
  nature: "Explore Ethiopia's breathtaking natural wonders, from towering mountains to serene lakes. Experience diverse ecosystems, unique wildlife, and landscapes that will leave you in awe.",
  historical: "Step back in time and explore Ethiopia's rich historical heritage. Visit ancient capitals, royal enclosures, and archaeological sites that tell the story of one of the world's oldest civilizations.",
  adventure: "For the thrill-seekers and nature lovers. Trek through stunning mountain ranges, explore active volcanoes, and discover remote valleys that offer unforgettable adventure experiences.",
  cultural: "Immerse yourself in Ethiopia's diverse cultures. Meet traditional communities, experience authentic customs, and learn about the rich cultural heritage that makes Ethiopia unique.",
  festival: "Join in the vibrant celebrations of Ethiopia's festivals. Experience colorful ceremonies, traditional music, and the joy of community gatherings that bring people together.",
};

export default function DestinationCategory() {
  const { category } = useParams();
  const label = LABELS[category] || category;
  const destinations = DESTINATIONS[category] || [];
  const description = CATEGORY_DESCRIPTIONS[category] || "Explore our amazing destinations in this category.";

  return (
    <section className="main-content" style={{ paddingTop: 120 }}>
      <div className="left-column">
        <h2 style={{ color: "#1da1f2", marginBottom: 12 }}>{label} Destinations</h2>
        <p style={{ marginBottom: 20, color: "#555", lineHeight: 1.6 }}>
          {description}
        </p>

        {destinations.length > 0 ? (
          <div className="destinations-list">
            {destinations.map((dest, index) => (
              <div key={index} className="destination-card">
                <h3 style={{ color: "#0077cc", marginBottom: 8 }}>{dest.name}</h3>
                <p style={{ color: "#666", margin: 0, lineHeight: 1.5 }}>{dest.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "#999", fontStyle: "italic" }}>
            Destinations for this category are being updated. Please check back soon!
          </p>
        )}

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}>
          <Link to="/booking" className="btn-primary">
            Book a Trip
          </Link>
          <Link to="/destinations" className="back-button" style={{ marginLeft: 0 }}>
            Back to Categories
          </Link>
        </div>
      </div>
      <div className="right-column">
        <div className="category-info-box">
          <h3 style={{ color: "#0077cc", marginBottom: 15 }}>Why Choose {label}?</h3>
          <p style={{ color: "#555", lineHeight: 1.6, marginBottom: 15 }}>
            Our {label.toLowerCase()} destinations are carefully selected to provide you with authentic experiences and unforgettable memories.
          </p>
          <ul style={{ marginTop: 15, paddingLeft: 20, color: "#333", lineHeight: 1.8 }}>
            <li>Expertly curated locations</li>
            <li>Local guides and support</li>
            <li>Flexible booking options</li>
            <li>Best price guarantee</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
