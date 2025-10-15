'use client'
 
import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import './Bharatanatyam.css';
 
const Bharatanatyam = () => {
    const [selectedMudra, setSelectedMudra] = useState(null);
    const router = useRouter();
    const contactRef = useRef(null);
 
    // --- Handlers for Navbar and Footer ---
    const handleExplore = (e) => {
        e.preventDefault();
        router.push("/india-dance-map"); // Assuming this is the correct path for the map
    };
 
    const scrollToContact = (e) => {
        e.preventDefault();
        contactRef.current?.scrollIntoView({ behavior: "smooth" });
    };
 
    const mudras = [
        {
            name: "Pataka",
            meaning: "Flag",
            description: "All fingers extended and held together, thumb bent and touching the side of the palm",
            uses: ["Cloud", "Forest", "Bosom", "Night", "River", "Goddess Lakshmi"],
            image: "/images/bharatnatyam_mudras/pataka.jpg"
        },
        {
            name: "Tripataka",
            meaning: "Three parts of a flag",
            description: "Ring finger bent while other fingers remain extended",
            uses: ["Crown", "Tree", "Flame", "Diamond", "Singing"],
            image: "/images/bharatnatyam_mudras/tripataka.jpg"
        },
        {
            name: "Ardhapataka",
            meaning: "Half flag",
            description: "Little finger extended downward from Tripataka position",
            uses: ["Leaf", "Tower", "Bank of river", "Disagreement"],
            image: "/images/bharatnatyam_mudras/ardhapataka.jpg"
        },
        {
            name: "Kartarimukha",
            meaning: "Scissor face",
            description: "Little and ring finger held together, middle and index fingers separated like scissors",
            uses: ["Lightning", "Disagreement", "Creeper", "Horn"],
            image: "/images/bharatnatyam_mudras/kartarimukha.jpg"
        },
        {
            name: "Mayura",
            meaning: "Peacock",
            description: "Thumb and ring finger held together, other fingers extended",
            uses: ["Peacock", "Applying kumkum", "Holding flowers", "Lord Krishna's crown"],
            image: "/images/bharatnatyam_mudras/mayura.jpg"
        },
        {
            name: "Ardhachandra",
            meaning: "Half moon",
            description: "Thumb extended from Pataka position",
            uses: ["Half moon", "The number five", "Spear tip"],
            image: "/images/bharatnatyam_mudras/ardhachandra.jpg"
        },
        {
            name: "Arala",
            meaning: "Bent",
            description: "Index finger extended and curved, thumb touching middle finger",
            uses: ["Drinking poison", "Holding a brush", "Tasting"],
            image: "/images/bharatnatyam_mudras/arala.jpg"
        },
        {
            name: "Shukatunda",
            meaning: "Parrot's beak",
            description: "All fingers held together at tips, forming a beak shape",
            uses: ["Parrot", "Shooting an arrow", "Whispering", "Kissing"],
            image: "/images/bharatnatyam_mudras/sukatunda.jpg"
        },
        {
            name: "Mushti",
            meaning: "Fist",
            description: "Fingers clenched with thumb placed over them",
            uses: ["Grasping", "Holding", "Steadiness", "Wrestling"],
            image: "/images/bharatnatyam_mudras/mushti.jpg"
        },
        {
            name: "Shikhara",
            meaning: "Peak",
            description: "Thumb extended upward from Mushti position",
            uses: ["God of love", "Man", "Enquiry", "Shiva lingam"],
            image: "/images/bharatnatyam_mudras/sikhara.jpg"
        },
        {
            name: "Kapittha",
            meaning: "Wood apple",
            description: "Index finger bent over thumb, other fingers extended",
            uses: ["Goddess Lakshmi", "Offering oblations", "Holding a mirror"],
            image: "/images/bharatnatyam_mudras/kapittha.jpg"
        },
        {
            name: "Katakamukha",
            meaning: "Opening in a bracelet",
            description: "All fingers held together with a small opening between thumb and index",
            uses: ["Plucking flowers", "Holding a garland", "Preparing for marriage"],
            image: "/images/bharatnatyam_mudras/katakamukha.jpg"
        },
        {
            name: "Suchi",
            meaning: "Needle",
            description: "Index finger extended, other fingers bent",
            uses: ["One", "Pointing", "Sky", "Sun", "Divine being"],
            image: "/images/bharatnatyam_mudras/suchi.jpg"
        },
        {
            name: "Chandrakala",
            meaning: "Phases of moon",
            description: "Thumb touching little finger tip, other fingers extended and separated",
            uses: ["Moon", "Beauty", "Meditation", "Face of goddess"],
            image: "/images/bharatnatyam_mudras/chandrakala.jpg"
        },
        {
            name: "Padmakosha",
            meaning: "Lotus bud",
            description: "All fingers held together at tips forming a bud",
            uses: ["Lotus bud", "Fruit", "Bell", "Deity"],
            image: "/images/bharatnatyam_mudras/padmakosa.jpg"
        },
        {
            name: "Sarpaśirsha",
            meaning: "Serpent's head",
            description: "All fingers extended upward, thumb bent",
            uses: ["Serpent", "Sprinkling water", "Offering worship"],
            image: "/images/bharatnatyam_mudras/sarpashirsa.jpg"
        },
        {
            name: "Mrigashirsha",
            meaning: "Deer's head",
            description: "Thumb touching little finger, other fingers extended",
            uses: ["Deer", "Applying perfume", "Writing", "Holding objects"],
            image: "/images/bharatnatyam_mudras/mrigashirsha.jpg"
        },
        {
            name: "Simhamukha",
            meaning: "Lion's face",
            description: "Middle and ring fingers bent inward, others extended",
            uses: ["Lion", "Mask", "Fragrance", "Meditation"],
            image: "/images/bharatnatyam_mudras/simhamukha.jpg"
        },
        {
            name: "Kangula",
            meaning: "Tail",
            description: "Index and middle fingers bent, ring and little fingers extended",
            uses: ["Tail", "Crescent moon", "Counting"],
            image: "/images/bharatnatyam_mudras/kangula.jpg"
        },
        {
            name: "Alapadma",
            meaning: "Blooming lotus",
            description: "Fingers spread apart like lotus petals",
            uses: ["Bloomed lotus", "Tank", "Pond", "Sacred offerings"],
            image: "/images/bharatnatyam_mudras/alapadma.jpg"
        },
        {
            name: "Chatura",
            meaning: "Square",
            description: "Thumb bent over ring and little fingers",
            uses: ["Umbrella", "Horse bridle", "Book", "Teaching"],
            image: "/images/bharatnatyam_mudras/catura.jpg"
        },
        {
            name: "Bhramara",
            meaning: "Bee",
            description: "Index finger curled over thumb, other fingers extended",
            uses: ["Bee", "Parrot", "Flying insects", "Union"],
            image: "/images/bharatnatyam_mudras/bhramara.jpg"
        },
        {
            name: "Hamsasya",
            meaning: "Swan's beak",
            description: "All fingers held together with tips touching",
            uses: ["Swan", "Picking flowers", "Writing"],
            image: "/images/bharatnatyam_mudras/hamsasya.jpg"
        },
        {
            name: "Hamsapaksha",
            meaning: "Swan's wing",
            description: "Fingers bent like a wing",
            uses: ["Swan's wing", "Number six", "Showing direction"],
            image: "/images/bharatnatyam_mudras/hamsapaksa.jpg"
        },
        {
            name: "Sandamsha",
            meaning: "Tongs",
            description: "Index and middle fingers touching thumb",
            uses: ["Tongs", "Picking small objects", "Offering"],
            image: "/images/bharatnatyam_mudras/sandamsa.jpg"
        },
        {
            name: "Mukula",
            meaning: "Bud",
            description: "All fingertips joined together",
            uses: ["Flower bud", "Eating", "Beauty", "Five elements"],
            image: "/images/bharatnatyam_mudras/mukula.jpg"
        },
        {
            name: "Tamrachuda",
            meaning: "Rooster",
            description: "Ring finger bent, others extended with gaps",
            uses: ["Rooster", "Writing", "Peacock", "Bird"],
            image: "/images/bharatnatyam_mudras/tamracuda.jpg"
        },
        {
            name: "Trishula",
            meaning: "Trident",
            description: "Middle finger bent, other fingers extended and separated",
            uses: ["Lord Shiva", "Trident", "Balance of energies", "Symbol of power"],
            image: "/images/bharatnatyam_mudras/trisula.jpg"
        }
    ];
    
    return (
    <>
        {/* === NAVBAR === */}
        <nav className="idm-navbar">
            <div className="idm-logo">NartakAI</div>
            <div className="idm-nav-center">
                <a href="/" className="idm-nav-link">Home</a>
                <a href="#" className="idm-nav-link" onClick={handleExplore}>Explore</a>
                <a href="#" className="idm-nav-link" onClick={scrollToContact}>Contact Us</a>
            </div>
        </nav>
 
        {/* === MAIN PAGE CONTENT === */}
        <div className="bharatanatyam-page">
            <section className="bn-hero">
                <div className="bn-hero-content">
                    <div className="bn-badge">Classical Dance of Tamil Nadu</div>
                    <h1 className="bn-hero-title">Bharatanatyam</h1>
                    <p className="bn-hero-subtitle">
                        One of the oldest classical dance forms of India, originating from the temples of Tamil Nadu
                    </p>
                </div>
                <div className="bn-hero-image">
                    <img src="/images/bharatnatyam_mudras/bharatanatyam.jpg" alt="Bharatanatyam dancer" />
                </div>
            </section>
 
             <section className="bn-section">
                <div className="bn-container">
                    <div className="bn-intro-grid">
                        <div className="bn-intro-text">
                            <h2 className="bn-section-title">The Divine Dance</h2>
                            <p>
                                Bharatanatyam is a major form of Indian classical dance that originated in Tamil Nadu.
                                It is one of the eight widely recognized Indian classical dance forms, and expresses
                                South Indian religious themes and spiritual ideas, particularly of Shaivism and Vaishnavism.
                            </p>
                            <p>
                                The dance form is known for its fixed upper torso, legs bent or knees flexed out combined
                                with spectacular footwork, and a sophisticated vocabulary of sign language based on gestures
                                of hands, eyes, and face muscles.
                            </p>
                        </div>
                        <div className="bn-intro-stats">
                            <div className="bn-stat-card">
                                <div className="bn-stat-number">2000+</div>
                                <div className="bn-stat-label">Years Old</div>
                            </div>
                            <div className="bn-stat-card">
                                <div className="bn-stat-number">28</div>
                                <div className="bn-stat-label">Single-Hand Mudras</div>
                            </div>
                            <div className="bn-stat-card">
                                <div className="bn-stat-number">24</div>
                                <div className="bn-stat-label">Double-Hand Mudras</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
 
            <section className="bn-section bn-dark">
                <div className="bn-container">
                    <h2 className="bn-section-title centered">Key Elements</h2>
                    <div className="bn-elements-grid">
                        <div className="bn-element-card">
                        <div className="bn-element-icon">🙏</div>
                        <h3>Mudras</h3>
                        <p>Hand gestures that convey meanings and emotions, forming the language of the dance</p>
                    </div>
                    <div className="bn-element-card">
                        <div className="bn-element-icon">👁️</div>
                        <h3>Abhinaya</h3>
                        <p>Facial expressions and body language used to express emotions and tell stories</p>
                    </div>
                    <div className="bn-element-card">
                        <div className="bn-element-icon">🦶</div>
                        <h3>Adavus</h3>
                        <p>Basic steps and movements that form the foundation of Bharatanatyam technique</p>
                    </div>
                    <div className="bn-element-card">
                        <div className="bn-element-icon">🎵</div>
                        <h3>Carnatic Music</h3>
                        <p>Traditional South Indian classical music that accompanies the dance</p>
                    </div>
                </div>
            </div>
        </section>
 
            <section className="bn-section">
                <div className="bn-container">
                    <h2 className="bn-section-title centered">Asamyuta Hastas (Single-Hand Mudras)</h2>
                    <p className="bn-section-description">
                        There are 28 fundamental single-hand mudras in Bharatanatyam. Each mudra has multiple meanings
                        depending on the context and can represent objects, emotions, or actions.
                    </p>
                    <div className="bn-mudras-grid">
                        {mudras.map((mudra, index) => (
                            <div
                            key={index}
                            className="bn-mudra-card"
                            onClick={() => setSelectedMudra(mudra)}
                            >
                                <div className="bn-mudra-image">
                                    <img
                                    src={mudra.image}
                                    alt={mudra.name}
                                    onError={(e) => {
                                        e.target.src = '/images/mudras/placeholder.jpg';
                                    }}
                                    />
                                </div>
                                <div className="bn-mudra-content">
                                    <h3 className="bn-mudra-name">{mudra.name}</h3>
                                    <p className="bn-mudra-meaning">{mudra.meaning}</p>
                                </div>
                    </div>
                ))}
                </div>
                </div>
            </section>
 
            <section className="bn-section bn-dark">
                <div className="bn-container">
                    <h2 className="bn-section-title centered">Performance Components</h2>
                    <div className="bn-performance-grid">
                        <div className="bn-performance-card">
                        <h3>Alarippu</h3>
                        <p>The opening item, an invocation and warm-up piece that awakens the body</p>
                        </div>
                        <div className="bn-performance-card">
                        <h3>Jatiswaram</h3>
                        <p>Pure dance (nritta) set to a raga, showcasing rhythmic patterns and footwork</p>
                        </div>
                        <div className="bn-performance-card">
                        <h3>Shabdam</h3>
                        <p>First item introducing abhinaya (expression) with simple poetic verses</p>
                        </div>
                        <div className="bn-performance-card">
                        <h3>Varnam</h3>
                        <p>The centerpiece combining pure dance and expression, demonstrating technical mastery</p>
                        </div>
                        <div className="bn-performance-card">
                        <h3>Padam</h3>
                        <p>Pure expression piece exploring themes of love and devotion</p>
                        </div>
                        <div className="bn-performance-card">
                        <h3>Tillana</h3>
                        <p>Concluding piece of pure dance with rhythmic brilliance and vigor</p>
                        </div>
                    </div>
                </div>
            </section>
 
            <section className="bn-section">
                <div className="bn-container">
                    <h2 className="bn-section-title centered">Traditional Costume & Jewelry</h2>
                    <div className="bn-costume-grid">
                        <div className="bn-costume-image">
                        <img src="/images/bharatnatyam_mudras/costume.jpg" alt="Bharatanatyam costume" />
                        </div>
                        <div className="bn-costume-content">
                        <div className="bn-costume-item">
                            <h4>Sari/Costume</h4>
                            <p>Specially stitched costume in silk, typically in vibrant colors with contrasting borders</p>
                        </div>
                        <div className="bn-costume-item">
                            <h4>Jewelry</h4>
                            <p>Temple jewelry including necklaces, earrings, nose ring, bangles, and waist belt</p>
                        </div>
                        <div className="bn-costume-item">
                            <h4>Hair Decoration</h4>
                            <p>Flowers (usually jasmine) and hair ornaments, with hair tied in a traditional bun</p>
                        </div>
                        <div className="bn-costume-item">
                            <h4>Ghungroos</h4>
                            <p>Ankle bells worn on both feet, creating rhythmic sounds during footwork</p>
                        </div>
                        <div className="bn-costume-item">
                            <h4>Makeup</h4>
                            <p>Dramatic eye makeup to emphasize facial expressions, with red kumkum on forehead</p>
                        </div>
                        </div>
                    </div>
                </div>
            </section>
 
            {/* Mudra Detail Modal */}
            {selectedMudra && (
                <div className="bn-modal" onClick={() => setSelectedMudra(null)}>
                <div className="bn-modal-content" onClick={(e) => e.stopPropagation()}>
                    <button className="bn-modal-close" onClick={() => setSelectedMudra(null)}>×</button>
                    <div className="bn-modal-grid">
                        <div className="bn-modal-image">
                            <img
                            src={selectedMudra.image}
                            alt={selectedMudra.name}
                            onError={(e) => {
                                e.target.src = '/images/mudras/placeholder.jpg';
                            }}
                            />
                        </div>
                        <div className="bn-modal-info">
                            <h2>{selectedMudra.name}</h2>
                            <p className="bn-modal-meaning">Meaning: {selectedMudra.meaning}</p>
                            <p className="bn-modal-description">{selectedMudra.description}</p>
                            <div className="bn-modal-uses">
                                <h4>Common Uses:</h4>
                                <ul>
                                    {selectedMudra.uses.map((use, idx) => (
                                    <li key={idx}>{use}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            )}
        </div>
 
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mudra Recognition</h3>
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
 
export default Bharatanatyam;
 