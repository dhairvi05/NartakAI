'use client';
 
import React, { useMemo, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import "../styles/india-dance-map.css";
 
const INDIA_STATES_GEOJSON = "/data/states_india.geojson";
 
// Cleaned up data and made title more accurate
const DANCE_DATA = {
  "Andhra Pradesh": "Kuchipudi",
  "Arunachal Pradesh": "Ponung",
  "Assam": "Sattriya",
  "Bihar": "Bidesia",
  "Chhattisgarh": "Panthi",
  "Goa": "Fugdi",
  "Gujarat": "Garba",
  "Haryana": "Phag Dance",
  "Himachal Pradesh": "Nati",
  "Jharkhand": "Paika",
  "Karnataka": "Yakshagana",
  "Kerala": "Theyyam",
  "Madhya Pradesh": "Matki Dance",
  "Maharashtra": "Lavani",
  "Manipur": "Manipuri",
  "Meghalaya": "Wangala",
  "Mizoram": "Cheraw",
  "Nagaland": "Chang Lo",
  "Odisha": "Odissi", // Removed redundant "Orissa"
  "Punjab": "Bhangra",
  "Rajasthan": "Ghoomar",
  "Sikkim": "Mask Dance",
  "Tamil Nadu": "Bharatanatyam",
  "Telangana": "Perini Shivatandavam",
  "Tripura": "Hojagiri",
  "Uttar Pradesh": "Charkula",
  "Uttarakhand": "Chholiya",
  "NCT of Delhi": "Kathak",
  "West Bengal": "Gaudiya Nritya",
  "Jammu & Kashmir": "Rouf",
  "Lakshadweep": "Lava",
  "Andaman & Nicobar Island": "Nicobari",
};
 
// --- Helper functions ---
const slugifyDance = (dance) =>
  String(dance || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
 
const getStateName = (props) =>
  props?.NAME_1 || props?.NAME_0 || props?.st_nm || props?.NAME || props?.name || "";
 
const getDanceForState = (stateName) =>
  stateName ? DANCE_DATA[stateName] || "" : "";
 
const getDanceImage = (dance) => {
  const slug = slugifyDance(dance);
  return slug ? `/images/dances/${slug}.jpg` : "/images/dances/placeholder.jpg";
};
 
// --- Main Component ---
export default function IndiaDanceMap() {
  const router = useRouter();
  const contactRef = useRef(null);
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, stateName: "", dance: "" });
 
  // This can be a const outside the component since it doesn't depend on props or state
  const projectionConfig = { scale: 1000, center: [80, 22] };
 
  const handleMouseMove = useCallback((evt, stateName, dance) => {
    // ✨ UX Improvement: Added offset for better tooltip placement
    const x = (evt.clientX ?? 0) + 15;
    const y = (evt.clientY ?? 0) + 15;
    setTooltip({ visible: true, x, y, stateName, dance });
  }, []);
 
  const handleMouseLeave = useCallback(() => {
    setTooltip((t) => ({ ...t, visible: false }));
  }, []);
 
  // ✨ Scalability Improvement: Generic click handler
  const handleClick = useCallback((dance) => {
    if (!dance) return;
    const danceSlug = slugifyDance(dance);
    // This will navigate to pages like /bharatanatyam, /garba, etc.
    // Make sure you have a dynamic route set up in Next.js, e.g., pages/[dance].js
    router.push(`/${danceSlug}`);
  }, [router]);
 
  // ✨ Accessibility Improvement: Keyboard navigation
  const handleKeyDown = useCallback((e, dance) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault(); // Prevent page scroll on spacebar press
        handleClick(dance);
    }
  }, [handleClick]);
 
  const handleExplore = (e) => {
    e.preventDefault();
    router.push("/india-dance-map");
  };
 
  const scrollToContact = (e) => {
    e.preventDefault();
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };
 
  return (
    <>
      <nav className="idm-navbar">
        <div className="idm-logo">NartakAI</div>
        <div className="idm-nav-center">
          <a href="/" className="idm-nav-link">Home</a>
          <a href="#" className="idm-nav-link" onClick={handleExplore}>Explore</a>
          <a href="#" className="idm-nav-link" onClick={scrollToContact}>Contact Us</a>
        </div>
      </nav>
 
      <div className="idm-container" aria-label="Map of traditional Indian dances">
        <h1 className="idm-title">Traditional Dances of India</h1>
 
        <div className="idm-map-wrapper">
          <ComposableMap projection="geoMercator" projectionConfig={projectionConfig} width={750} height={800}>
            <Geographies geography={INDIA_STATES_GEOJSON}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const stateName = getStateName(geo.properties);
                  const dance = getDanceForState(stateName);
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      tabIndex={0}
                      role="button"
                      aria-label={`${stateName}: ${dance || 'No dance data'}`}
                      className="idm-state"
                      onMouseMove={(evt) => handleMouseMove(evt, stateName, dance)}
                      onMouseLeave={handleMouseLeave}
                      onClick={() => handleClick(dance)}
                      onKeyDown={(e) => handleKeyDown(e, dance)}
                      style={{
                        default: { fill: "#F5EFE6", stroke: "#C9B8A5", strokeWidth: 0.8 },
                        hover: { fill: "#E8DCCB", stroke: "#8B6F47", cursor: "pointer" },
                        pressed: { fill: "#DFCDB6", stroke: "#7A5E3A" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
 
          {/* Tooltip */}
          {tooltip.visible && tooltip.dance && (
            <div
              className="idm-tooltip"
              style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
              role="tooltip"
            >
              <img
                className="idm-tooltip-image"
                src={getDanceImage(tooltip.dance)}
                onError={(e) => (e.currentTarget.src = "/images/dances/placeholder.jpg")}
                alt={`${tooltip.dance} photo`}
              />
              <div className="idm-tooltip-title">{tooltip.stateName}</div>
              <div className="idm-tooltip-sub">{tooltip.dance}</div>
              <div className="idm-tooltip-hint">Click to learn more</div>
            </div>
          )}
        </div>
      </div>
      
      {/* === START: ADDED FOOTER === */}
      {/* Note: You will need to add the CSS for these classes to your stylesheet. */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>NartakAI</h3>
            <p>
              Preserving Indian classical dance heritage through advanced machine learning
              and computer vision technology.
            </p>
          </div>
 
          <div className="footer-section">
            <h3>Quick Links</h3>
            <a href="#">Home</a>
            <a href="#" onClick={handleExplore}>Explore</a>
            <a href="#" onClick={scrollToContact}>Contact Us</a>
          </div>
 
          <div className="footer-section" ref={contactRef}>
            <h3>Contact</h3>
            <p>📞 Phone: +91 9876543210</p>
            <p>✉️ Email: info@mudra-recognition.com</p>
          </div>
        </div>
 
        <div className="footer-bottom">
          <div>© 2025 NartakAI. AICTE Initiative.</div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
      {/* === END: ADDED FOOTER === */}
    </>
  );
}