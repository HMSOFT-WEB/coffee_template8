import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PresentationControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import * as THREE from 'three';
import './index.css';

import logo from './assets/logo.png';
import heroImg from './assets/hero.png';
import prodImg from './assets/prod1.png';

// 3D Abstract Coffee Bean
function CoffeeBean() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={[1.5, 2, 1.2]}>
        {/* Simple approximation of a coffee bean using a modified sphere */}
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
          color="#2a1b14" 
          roughness={0.7} 
          metalness={0.1}
          bumpScale={0.05}
        />
        {/* The crevice of the bean */}
        <mesh position={[0, 0, 0.9]}>
          <boxGeometry args={[0.1, 2, 0.5]} />
          <meshStandardMaterial color="#140c08" />
        </mesh>
      </mesh>
    </Float>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        <div className="logo">
          <img src={logo} alt="HMSOFT ROASTERS" onError={(e) => e.target.style.display='none'} />
          HMSOFT ROASTERS
        </div>
        
        <nav className="nav-links">
          <a href="#">Shop Coffee</a>
          <a href="#">Equipment</a>
          <a href="#">Our Story</a>
          <a href="#">Journal</a>
        </nav>
        
        <div className="nav-icons">
          <button><Search size={22} strokeWidth={1.5} /></button>
          <button><User size={22} strokeWidth={1.5} /></button>
          <button><ShoppingCart size={22} strokeWidth={1.5} /></button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img src={heroImg} alt="Specialty Coffee Roasting" />
      </div>
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <motion.span 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Single Origin Reserve
        </motion.span>
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          The Art of <br /><span>Perfect Roast</span>
        </motion.h1>
        <motion.p 
          className="hero-desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Ethically sourced from the highest altitude farms in Ethiopia. Roasted to order in small batches to preserve every delicate tasting note.
        </motion.p>
        <motion.button 
          className="btn-primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Shop The Reserve
        </motion.button>
      </div>
    </section>
  );
}

function Story3D() {
  return (
    <section className="story-section">
      <motion.div 
        className="story-content"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>Mastering the Bean</h2>
        <p>Every coffee bean tells a story of its origin. From the volcanic soils of Central America to the high-altitude climates of East Africa, we travel the world to find the most exceptional microlots.</p>
        <p>Our roasting philosophy is simple: highlight the inherent characteristics of the coffee, never masking it. The result is a cup of unparalleled clarity and complexity.</p>
        <button className="btn-outline" style={{ marginTop: '2rem' }}>Discover Our Process</button>
      </motion.div>
      
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffdca8" />
          <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#a37e58" />
          <Environment preset="apartment" />
          
          <PresentationControls global rotation={[0, 0, 0]} polar={[-0.4, 0.4]} azimuth={[-Math.PI/2, Math.PI/2]} config={{ mass: 2, tension: 400 }}>
            <CoffeeBean />
          </PresentationControls>
          
          <ContactShadows position={[0, -2, 0]} opacity={0.7} scale={10} blur={2.5} far={4} color="#000000" />
        </Canvas>
      </div>
    </section>
  );
}

function Products() {
  const coffees = [
    {
      origin: "Ethiopia Yirgacheffe",
      name: "Washed Heirloom",
      notes: "Jasmine, Bergamot, Earl Grey",
      price: "$24.00",
      img: prodImg
    },
    {
      origin: "Colombia Geisha",
      name: "Finca El Paraiso",
      notes: "Orange Blossom, Peach, Honey",
      price: "$45.00",
      img: prodImg
    },
    {
      origin: "Guatemala",
      name: "Antigua Bourbon",
      notes: "Dark Chocolate, Cherry, Almond",
      price: "$22.00",
      img: prodImg
    }
  ];

  return (
    <section className="products">
      <h2 className="section-title">Current Offerings</h2>
      
      <div className="product-grid">
        {coffees.map((coffee, idx) => (
          <motion.div 
            className="product-card" 
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
          >
            <div className="product-img-wrap">
              <img src={coffee.img} alt={coffee.name} />
              <div className="product-overlay">
                <button className="btn-outline">Add to Cart</button>
              </div>
            </div>
            <div className="product-origin">{coffee.origin}</div>
            <h3 className="product-name">{coffee.name}</h3>
            <div className="product-notes">{coffee.notes}</div>
            <div className="product-price">{coffee.price}</div>
          </motion.div>
        ))}
      </div>
      
      <div style={{ marginTop: '5rem' }}>
        <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)' }}>
          View All Coffees
        </button>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story3D />
        <Products />
      </main>
      <footer className="footer">
        <div className="footer-logo">HMSOFT ROASTERS</div>
        <div className="footer-links">
          <a href="#">Wholesale</a>
          <a href="#">Subscriptions</a>
          <a href="#">Brew Guides</a>
          <a href="#">Locations</a>
        </div>
        <div className="footer-bottom">
          <p>© 2026 HMSOFT Specialty Coffee Roasters. Crafted with passion.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
