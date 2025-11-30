import React, { useEffect, useState } from "react";
import ArtCard from "../components/ArtCard.jsx";
import { Link } from "react-router-dom";
import apiService from "../services/apiService.js";
import SAMPLE_ARTWORKS from "../services/sampleArtworks.js";

const normalize = (res) => {
  if (!res) return [];
  if (Array.isArray(res)) return res;
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.artworks)) return res.data.artworks;
  if (Array.isArray(res.data?.data)) return res.data.data;
  return [];
};

const HomePage = () => {
  const [featuredArtworks, setFeaturedArtworks] = useState([]);
  const [trendingArtworks, setTrendingArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const getArtworks = async () => {
      setIsLoading(true);
      try {
        const resp = await apiService.get("/artworks");
        console.debug("GET /artworks response:", resp?.data ?? resp);
        const arr = normalize(resp);
        const final = (arr && arr.length) ? arr : SAMPLE_ARTWORKS;
        if (!mounted) return;
        setFeaturedArtworks(final.slice(0, 8));
        setTrendingArtworks(final.slice(8, 16));
      } catch (err) {
        console.error("Failed to fetch artworks (home)", err);
        if (!mounted) return;
        setFeaturedArtworks(SAMPLE_ARTWORKS.slice(0, 8));
        setTrendingArtworks(SAMPLE_ARTWORKS.slice(8, 16));
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    getArtworks();
    return () => { mounted = false; };
  }, []);

  const renderGrid = (items) => {
    if (!items || items.length === 0)
      return <p style={{ textAlign: "center" }}>No artworks available.</p>;
    return (
      <div className="grid-container">
        {items.map((art) => (
          <div data-animate="fade-up" key={art.id ?? art.title}>
            <ArtCard
              id={art.id ?? art._id ?? art.title}
              title={art.title}
              artist={art.artist}
              imageUrl={art.imageUrl}
              price={art.price}
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <section className="hero-section" data-animate="fade-up">
        <div className="hero-bg" />
        <div className="hero-inner">
          <h1 className="hero-title">Where Art & Connection Flourish</h1>
          <p className="hero-sub">Discover exceptional artists and curated exhibitions.</p>
          <Link to="/visitor-dashboard" className="btn btn-primary hero-btn">Explore The Gallery</Link>
        </div>
      </section>

      <h2 className="section-header" data-animate="fade-left">Featured Collection</h2>
      {isLoading ? <p>Loading collection...</p> : renderGrid(featuredArtworks)}

      <h2 className="section-header" style={{ marginTop: "3rem" }} data-animate="fade-left">Trending Now</h2>
      {isLoading ? <p>Loading artworks...</p> : renderGrid(trendingArtworks)}

      <section className="exhibition-highlight" data-animate="fade-up" style={{ marginTop: "3rem" }}>
        <div className="exhibition-image"></div>
        <div className="exhibition-text">
          <h2>Featured Exhibition</h2>
          <h3>Echoes of Stillness</h3>
          <p>A curated journey through contemporary expression.</p>
          <Link to="/exhibition" className="explore-btn">View Exhibition →</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
