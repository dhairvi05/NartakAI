'use client'
 
import React from 'react';
import { useRouter } from 'next/navigation';
import './hero.css';
import IndiaDanceMap from '../india-dance-map';
 
const Hero = ({ onOpenLogin, onOpenSignup }) => {
  const router = useRouter();
 
  return (
    <>
      <nav className="navbar">
        <div className="logo">NartakAI</div>
        <div className="nav-center">
          <a href="#" className="nav-link">Home</a>
          <a
  href="#"
  className="nav-link"
  onClick={(e) => {
    e.preventDefault();
    router.push("/history");
  }}
>
  History
</a>

          <a href="#" className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            router.push("/india-dance-map");
          }}>
          Explore India
          </a>
          <a href="#" className="nav-link">Try With AI</a>
        </div>
        <div className="nav-buttons">
          <button className="btn btn-ghost" onClick={onOpenLogin}>Sign In</button>
          <button className="btn btn-primary" onClick={onOpenSignup}>Get Started</button>
        </div>
      </nav>
 
      <div className="gradient-bg"></div>
      <div className="noise"></div>
      <div className="floating-element float-1"></div>
      <div className="floating-element float-2"></div>
 
      <main className="hero">
       
        <h1>Mudras in Indian Dance Forms</h1>
       
        <p className="subtitle">Preserving cultural heritage through machine learning and computer vision</p>
 
        <div className="description-card">
          <p>Mudras (hand gestures) in various dance forms of India play an important role in the communication between the artist and the audience. They are critical to conveying the meaning and feeling to the audience.</p>
         
          <p>Develop machine learning algorithms to identify mudras from full body or hand images in Indian classical dance forms, enabling better preservation and understanding of this ancient art form.</p>
        </div>
 
        <div className="cta-section">
          <button className="btn btn-primary btn-large" onClick={onOpenSignup}>Start Building</button>
        </div>
      </main>
 
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>NartakAI</h3>
            <p>Preserving Indian classical dance heritage through advanced machine learning and computer vision technology.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <a href="#">Home</a>
            <a href="#">Explore</a>
            <a href="#">Documentation</a>
            <a href="#">Contact Us</a>
          </div>
          <div className="footer-section">
            <h3>Resources</h3>
            <a href="#">API Documentation</a>
            <a href="#">Research Papers</a>
            <a href="#">Dataset</a>
            <a href="#">Community</a>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <a href="#">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Email</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2025 Mudra Recognition. AICTE Initiative.</div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
};
 
export default Hero;