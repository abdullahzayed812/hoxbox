/**
 * HOXBOX - Marketing Website Landing Page
 * Complete Landing Page with Features, Download, Contact
 */

import React, { useState } from 'react';

// Hero Section
const HeroSection: React.FC = () => (
  <section style={styles.hero}>
    <div style={styles.heroContent}>
      <h1 style={styles.heroTitle}>
        🎭 Welcome to <span style={styles.heroHighlight}>HOXBOX</span>
      </h1>
      <p style={styles.heroSubtitle}>
        The ultimate destination for anime lovers. Watch trending dramas, earn rewards, and immerse yourself in unique anime universes.
      </p>
      <div style={styles.heroButtons}>
        <button style={styles.primaryBtn}>
          📱 Download App
        </button>
        <button style={styles.secondaryBtn}>
          🌐 Try Web
        </button>
      </div>
      <div style={styles.heroStats}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>1M+</span>
          <span style={styles.statLabel}>Downloads</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>50K+</span>
          <span style={styles.statLabel}>Episodes</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>100+</span>
          <span style={styles.statLabel}>Countries</span>
        </div>
      </div>
    </div>
    <div style={styles.heroVisual}>
      <div style={styles.phoneMockup}>📱</div>
    </div>
  </section>
);

// Features Section
const FeaturesSection: React.FC = () => (
  <section style={styles.section}>
    <h2 style={styles.sectionTitle}>Why Choose HOXBOX?</h2>
    <div style={styles.featuresGrid}>
      {[
        { icon: '🎬', title: 'HD Streaming', desc: 'Watch in stunning HD quality with no interruptions' },
        { icon: '🎁', title: 'Earn Rewards', desc: 'Collect coins and unlock exclusive content' },
        { icon: '🌍', title: '4 Unique Worlds', desc: 'Explore Boy, Girl, Femboy & Classic universes' },
        { icon: '⚡', title: 'Offline Mode', desc: 'Download episodes and watch anywhere' },
        { icon: '🔒', title: 'Secure & Private', desc: 'Your data is always protected' },
        { icon: '🌐', title: 'Multi-language', desc: 'Available in 20+ languages' },
      ].map((feature, idx) => (
        <div key={idx} style={styles.featureCard}>
          <div style={styles.featureIcon}>{feature.icon}</div>
          <h3 style={styles.featureTitle}>{feature.title}</h3>
          <p style={styles.featureDesc}>{feature.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

// Universes Section
const UniversesSection: React.FC = () => (
  <section style={{ ...styles.section, backgroundColor: '#0f172a' }}>
    <h2 style={styles.sectionTitle}>Explore Our Universes</h2>
    <div style={styles.universesGrid}>
      {[
        { name: 'Boy Universe', icon: '🦸', color: '#00BFFF', desc: 'Epic hero adventures with cyber aesthetics' },
        { name: 'Girl Universe', icon: '✨', color: '#FF69B4', desc: 'Magical kawaii dreams come true' },
        { name: 'Femboy Universe', icon: '😺', color: '#B388FF', desc: 'Playful neon cyberpunk vibes' },
        { name: 'Classic Universe', icon: '🎭', color: '#E50914', desc: 'Timeless dramas for everyone' },
      ].map((universe, idx) => (
        <div key={idx} style={{ ...styles.universeCard, borderColor: universe.color }}>
          <div style={{ ...styles.universeIcon, backgroundColor: universe.color + '20' }}>{universe.icon}</div>
          <h3 style={{ color: universe.color }}>{universe.name}</h3>
          <p style={styles.universeDesc}>{universe.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

// Download Section
const DownloadSection: React.FC = () => (
  <section style={styles.section}>
    <h2 style={styles.sectionTitle}>Get Started Today</h2>
    <div style={styles.downloadGrid}>
      <div style={styles.downloadCard}>
        <div style={styles.downloadIcon}>🍎</div>
        <h3>iOS App</h3>
        <p>Download from App Store</p>
        <button style={styles.downloadBtn}>App Store →</button>
      </div>
      <div style={styles.downloadCard}>
        <div style={styles.downloadIcon}>🤖</div>
        <h3>Android App</h3>
        <p>Download from Play Store</p>
        <button style={styles.downloadBtn}>Play Store →</button>
      </div>
      <div style={styles.downloadCard}>
        <div style={styles.downloadIcon}>🌐</div>
        <h3>Web App</h3>
        <p>Watch instantly in browser</p>
        <button style={styles.downloadBtn}>Open Web →</button>
      </div>
    </div>
  </section>
);

// Contact Section
const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };
  
  return (
    <section style={{ ...styles.section, backgroundColor: '#0f172a' }}>
      <h2 style={styles.sectionTitle}>Contact Us</h2>
      <div style={styles.contactGrid}>
        <form style={styles.contactForm} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            style={styles.input}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={styles.input}
            required
          />
          <textarea
            placeholder="Your Message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            style={{ ...styles.input, minHeight: '120px', resize: 'vertical' }}
            required
          />
          <button type="submit" style={styles.primaryBtn}>Send Message</button>
        </form>
        <div style={styles.contactInfo}>
          <h3>Get in Touch</h3>
          <p>📧 support@hoxbox.com</p>
          <p>🌍 www.hoxbox.com</p>
          <p>💬 Live Chat Available 24/7</p>
          <div style={styles.socialLinks}>
            <span style={styles.socialIcon}>📘</span>
            <span style={styles.socialIcon}>🐦</span>
            <span style={styles.socialIcon}>📸</span>
            <span style={styles.socialIcon}>📺</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer: React.FC = () => (
  <footer style={styles.footer}>
    <div style={styles.footerContent}>
      <div style={styles.footerBrand}>
        <span style={styles.footerLogo}>🎭 HOXBOX</span>
        <p>The best anime streaming experience.</p>
      </div>
      <div style={styles.footerLinks}>
        <a href="/about">About</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/contact">Contact</a>
      </div>
      <div style={styles.footerBottom}>
        <p>© 2024 HOXBOX. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Main App
export const MarketingWebsite: React.FC = () => {
  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <span style={styles.navLogo}>🎭 HOXBOX</span>
        <div style={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#universes">Universes</a>
          <a href="#download">Download</a>
          <a href="#contact">Contact</a>
        </div>
        <button style={styles.navBtn}>Get Started</button>
      </nav>
      <HeroSection />
      <FeaturesSection />
      <UniversesSection />
      <DownloadSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

// Styles
const styles: any = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#0a0a1a',
    color: '#e2e8f0',
    minHeight: '100vh',
    margin: 0,
    padding: 0,
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 40px',
    backgroundColor: 'rgba(10, 10, 26, 0.95)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    borderBottom: '1px solid #1e293b',
  },
  navLogo: { fontSize: '24px', fontWeight: 'bold' },
  navLinks: { display: 'flex', gap: '32px' },
  navLinksa: { color: '#94a3b8', textDecoration: 'none', fontSize: '14px' },
  navBtn: { padding: '10px 20px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer', fontWeight: 600 },
  hero: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '120px 80px 80px', minHeight: '90vh', maxWidth: '1400px', margin: '0 auto' },
  heroContent: { flex: 1 },
  heroTitle: { fontSize: '56px', fontWeight: 'bold', marginBottom: '24px', lineHeight: 1.2 },
  heroHighlight: { color: '#3b82f6' },
  heroSubtitle: { fontSize: '20px', color: '#94a3b8', marginBottom: '40px', lineHeight: 1.6 },
  heroButtons: { display: 'flex', gap: '16px', marginBottom: '60px' },
  primaryBtn: { padding: '16px 32px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '16px', fontWeight: 600, cursor: 'pointer' },
  secondaryBtn: { padding: '16px 32px', backgroundColor: 'transparent', border: '2px solid #3b82f6', borderRadius: '12px', color: '#3b82f6', fontSize: '16px', fontWeight: 600, cursor: 'pointer' },
  heroStats: { display: 'flex', gap: '48px' },
  statItem: { display: 'flex', flexDirection: 'column' },
  statNumber: { fontSize: '32px', fontWeight: 'bold', color: '#fff' },
  statLabel: { fontSize: '14px', color: '#94a3b8' },
  heroVisual: { flex: 1, display: 'flex', justifyContent: 'center' },
  phoneMockup: { fontSize: '200px', opacity: 0.8 },
  section: { padding: '80px', backgroundColor: '#0a0a1a' },
  sectionTitle: { fontSize: '40px', fontWeight: 'bold', textAlign: 'center', marginBottom: '60px' },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', maxWidth: '1200px', margin: '0 auto' },
  featureCard: { padding: '32px', backgroundColor: '#1e293b', borderRadius: '16px', textAlign: 'center' },
  featureIcon: { fontSize: '48px', marginBottom: '16px' },
  featureTitle: { fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' },
  featureDesc: { fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 },
  universesGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px', margin: '0 auto' },
  universeCard: { padding: '32px 24px', backgroundColor: '#1e293b', borderRadius: '16px', textAlign: 'center', border: '2px solid' },
  universeIcon: { fontSize: '64px', marginBottom: '16px', display: 'inline-block', padding: '20px', borderRadius: '50%' },
  universeDesc: { fontSize: '14px', color: '#94a3b8', lineHeight: 1.6 },
  downloadGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px', maxWidth: '900px', margin: '0 auto' },
  downloadCard: { padding: '40px', backgroundColor: '#1e293b', borderRadius: '16px', textAlign: 'center' },
  downloadIcon: { fontSize: '64px', marginBottom: '16px' },
  downloadBtn: { padding: '12px 24px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '8px', color: '#fff', fontWeight: 600, cursor: 'pointer', marginTop: '16px' },
  contactGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', maxWidth: '1000px', margin: '0 auto' },
  contactForm: { display: 'flex', flexDirection: 'column', gap: '16px' },
  input: { padding: '16px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff', fontSize: '16px' },
  contactInfo: { padding: '32px', backgroundColor: '#1e293b', borderRadius: '16px' },
  contactInfoh3: { fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' },
  socialLinks: { display: 'flex', gap: '16px', marginTop: '24px' },
  socialIcon: { fontSize: '32px', cursor: 'pointer' },
  footer: { backgroundColor: '#0f172a', borderTop: '1px solid #1e293b', padding: '40px 80px' },
  footerContent: { maxWidth: '1200px', margin: '0 auto' },
  footerBrand: { marginBottom: '24px' },
  footerLogo: { fontSize: '24px', fontWeight: 'bold' },
  footerLinks: { display: 'flex', gap: '32px', marginBottom: '24px' },
  footerLinksa: { color: '#94a3b8', textDecoration: 'none' },
  footerBottom: { paddingTop: '24px', borderTop: '1px solid #1e293b', textAlign: 'center', color: '#64748b', fontSize: '14px' },
};

export default MarketingWebsite;