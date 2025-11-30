// src/pages/AboutPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero" data-animate="fade-up">
        <div className="about-hero-inner">
          <h1 className="about-title">About ArtConnect</h1>
          <p className="about-tagline">
            Connecting artists with collectors worldwide
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Our Mission</h2>
        <p className="about-text">
          ArtConnect is a premier online gallery dedicated to showcasing exceptional
          contemporary and classical artwork. We believe art transcends boundaries and
          connects people through shared appreciation of creativity and craftsmanship.
        </p>
        <p className="about-text">
          Our platform empowers emerging and established artists to reach a global
          audience of collectors, while providing enthusiasts with curated access to
          original and limited-edition pieces.
        </p>
      </section>

      {/* Values Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Our Values</h2>
        <div className="about-values-grid">
          <div className="value-card" data-animate="zoom-in">
            <div className="value-icon">🎨</div>
            <h3>Creativity</h3>
            <p>We celebrate artistic expression in all its forms.</p>
          </div>

          <div className="value-card" data-animate="zoom-in">
            <div className="value-icon">🤝</div>
            <h3>Community</h3>
            <p>Building meaningful connections between artists and collectors.</p>
          </div>

          <div className="value-card" data-animate="zoom-in">
            <div className="value-icon">✨</div>
            <h3>Quality</h3>
            <p>Curating only the finest works of art and craftsmanship.</p>
          </div>

          <div className="value-card" data-animate="zoom-in">
            <div className="value-icon">🌍</div>
            <h3>Accessibility</h3>
            <p>Making art accessible to collectors worldwide.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Meet Our Team</h2>
        <div className="about-team-grid">
          <div className="team-member" data-animate="fade-up">
            <div className="team-avatar" style={{ backgroundColor: "#c79c43" }}>
              AR
            </div>
            <h3>Alex Rivera</h3>
            <p className="team-role">Founder & CEO</p>
            <p className="team-bio">
              Visionary art enthusiast with 15+ years in gallery curation.
            </p>
          </div>

          <div className="team-member" data-animate="fade-up">
            <div className="team-avatar" style={{ backgroundColor: "#a8876b" }}>
              SK
            </div>
            <h3>Sofia Khan</h3>
            <p className="team-role">Chief Curator</p>
            <p className="team-bio">
              Expert in contemporary and classical art with a global network.
            </p>
          </div>

          <div className="team-member" data-animate="fade-up">
            <div className="team-avatar" style={{ backgroundColor: "#8b7355" }}>
              JM
            </div>
            <h3>James Mitchell</h3>
            <p className="team-role">Technical Director</p>
            <p className="team-bio">
              Full-stack developer passionate about digital art experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats" data-animate="fade-up">
        <div className="stats-container">
          <div className="stat-item" data-animate="zoom-in">
            <h3 className="stat-number">2.5K+</h3>
            <p className="stat-label">Artworks Listed</p>
          </div>

          <div className="stat-item" data-animate="zoom-in">
            <h3 className="stat-number">850+</h3>
            <p className="stat-label">Active Artists</p>
          </div>

          <div className="stat-item" data-animate="zoom-in">
            <h3 className="stat-number">15K+</h3>
            <p className="stat-label">Registered Collectors</p>
          </div>

          <div className="stat-item" data-animate="zoom-in">
            <h3 className="stat-number">45</h3>
            <p className="stat-label">Countries Reached</p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Our Journey</h2>
        <div className="about-timeline">
          <div className="timeline-item" data-animate="fade-up">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>2019</h3>
              <p>ArtConnect founded with a vision to democratize art collection.</p>
            </div>
          </div>

          <div className="timeline-item" data-animate="fade-up">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>2020</h3>
              <p>Launched first digital exhibition with 200+ participating artists.</p>
            </div>
          </div>

          <div className="timeline-item" data-animate="fade-up">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>2022</h3>
              <p>Expanded to 30 countries and onboarded 500+ artists worldwide.</p>
            </div>
          </div>

          <div className="timeline-item" data-animate="fade-up">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>2024</h3>
              <p>Reached 15,000 collectors and launched AI-powered curation system.</p>
            </div>
          </div>

          <div className="timeline-item" data-animate="fade-up">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>2025</h3>
              <p>Launched mobile app and introduced NFT gallery for digital artists.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Press & Recognition Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Press & Recognition</h2>
        <div className="about-press-grid">
          <div className="press-item" data-animate="zoom-in">
            <div className="press-logo">ART TODAY</div>
            <p>"ArtConnect is revolutionizing how art is bought and sold online."</p>
          </div>

          <div className="press-item" data-animate="zoom-in">
            <div className="press-logo">GLOBAL ART</div>
            <p>"The most innovative platform for emerging artists in 2024."</p>
          </div>

          <div className="press-item" data-animate="zoom-in">
            <div className="press-logo">TECH WEEKLY</div>
            <p>"Best-designed art marketplace with exceptional user experience."</p>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="about-cta" data-animate="fade-up">
        <h2>Ready to Explore?</h2>
        <p>
          Whether you're an artist looking to showcase your work or a collector
          seeking the perfect piece, ArtConnect is your destination.
        </p>
        <div className="cta-buttons">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/visitor-dashboard")}
            data-animate="fade-up"
          >
            Explore Gallery
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/contact")}
            data-animate="fade-up"
          >
            Get in Touch
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="about-section" data-animate="fade-up">
        <h2 className="about-h2">Frequently Asked Questions</h2>
        <div className="about-faq">
          <div className="faq-item" data-animate="fade-up">
            <h3>How do I list my artwork for sale?</h3>
            <p>
              As an artist, navigate to your dashboard and select "List for Sale". 
              Follow the simple process to upload images, set pricing, and connect 
              with potential buyers.
            </p>
          </div>

          <div className="faq-item" data-animate="fade-up">
            <h3>Is there a commission on sales?</h3>
            <p>
              We charge a fair 15% commission on successful sales to maintain our 
              platform and provide world-class support to our community.
            </p>
          </div>

          <div className="faq-item" data-animate="fade-up">
            <h3>How are payments processed?</h3>
            <p>
              All transactions are secure and processed through industry-leading 
              payment gateways. Sellers receive payments within 5-7 business days 
              after successful completion.
            </p>
          </div>

          <div className="faq-item" data-animate="fade-up">
            <h3>Can I sell digital artwork?</h3>
            <p>
              Yes! We support both physical and digital artwork. Digital pieces can 
              include prints, NFTs, digital paintings, and design work.
            </p>
          </div>

          <div className="faq-item" data-animate="fade-up">
            <h3>What is your return policy?</h3>
            <p>
              Physical artworks can be returned within 30 days if not as described. 
              Digital artwork sales are final. Contact our support team for assistance.
            </p>
          </div>

          <div className="faq-item" data-animate="fade-up">
            <h3>How do I become a verified artist?</h3>
            <p>
              Submit your portfolio through your artist dashboard. Our curation team 
              reviews and verifies new artists within 2-3 business days.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <section className="about-footer-cta" data-animate="fade-up">
        <div className="footer-cta-inner">
          <h2>Join Our Community Today</h2>
          <p>
            Be part of a global movement celebrating art, creativity, and human connection.
          </p>
          <div className="footer-cta-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/signup")}
            >
              Sign Up Now
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/exhibition")}
            >
              View Exhibitions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
