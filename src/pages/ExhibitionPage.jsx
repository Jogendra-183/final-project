// ExhibitionPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import apiService from "../services/apiService.js";

const getLS = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? JSON.stringify(d));
  } catch {
    return d;
  }
};
const setLS = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const ArtworkModal = ({ open, onClose, artwork }) => {
  if (!open || !artwork) return null;

  return (
    <div className="expo-modal" onClick={onClose}>
      <div className="expo-modal-inner" onClick={(e) => e.stopPropagation()}>
        <img src={artwork.imageUrl} alt={artwork.title} />
        <div className="expo-modal-info">
          <h2>{artwork.title}</h2>
          <p className="expo-modal-artist">by {artwork.artist}</p>
          <p className="expo-modal-style">{artwork.style}</p>
          {typeof artwork.price === "number" && (
            <p className="expo-modal-price">
              ₹{artwork.price.toLocaleString()}
            </p>
          )}
        </div>
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const ExhibitionPage = () => {
  const [artworks, setArtworks] = useState([]);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [guestbookInput, setGuestbookInput] = useState("");
  const [notes, setNotes] = useState(() => getLS("guestbookNotes", []));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const res = await apiService.get("/artworks");
        setArtworks(res.data);
      } catch (err) {
        console.error("Failed to load exhibition artworks", err);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    setLS("guestbookNotes", notes);
  }, [notes]);

  const artists = useMemo(() => {
    const byArtist = new Map();
    artworks.forEach((a) => {
      if (!byArtist.has(a.artist)) {
        byArtist.set(a.artist, { name: a.artist, count: 0 });
      }
      byArtist.get(a.artist).count += 1;
    });
    return Array.from(byArtist.values());
  }, [artworks]);

  const handlePostNote = (e) => {
    e.preventDefault();
    const text = guestbookInput.trim();
    if (!text) return;
    const next = [{ id: Date.now(), text }, ...notes];
    setNotes(next);
    setGuestbookInput("");
  };

  return (
    <div className="exhibition-page">
      {/* Hero / intro section (your existing styles) */}
      <section className="hero-section expo-hero" data-animate="fade-up">
        <div className="hero-container">
          <h1 className="hero-title">Echoes of Stillness</h1>
          <p className="hero-sub">
            Modern expressions of light, form, and emotion. A digital
            exhibition featuring emerging and established voices.
          </p>
          <div className="hero-actions">
            <a href="#gallery" className="btn btn-primary hero-btn">
              Explore Art ↓
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="expo-section" data-animate="fade-up">
        <h2 className="section-header">Gallery</h2>
        {isLoading ? (
          <p className="section-sub">Loading artworks…</p>
        ) : (
          <div className="exhibition-grid">
            {artworks.map((a) => (
              <div
                key={a.id}
                className="exhibition-card"
                data-animate="fade-up"
                onClick={() => setSelectedArtwork(a)}
              >
                <div className="exhibition-card-image">
                  <img src={a.imageUrl} alt={a.title} />
                </div>
                <div className="exhibition-card-body">
                  <h3>{a.title}</h3>
                  <p>{a.artist}</p>
                  {typeof a.price === "number" && (
                    <p className="exhibition-price">
                      ₹{a.price.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Artists */}
      <section className="expo-section" data-animate="fade-up">
        <h2 className="section-header">Artists</h2>
        <div className="expo-artists">
          {artists.map((ar) => (
            <div key={ar.name} className="artist-mini" data-animate="fade-up">
              <div className="artist-avatar">
                <span>{ar.name.charAt(0)}</span>
              </div>
              <div>
                <h3>{ar.name}</h3>
                <p>{ar.count} works in this exhibition</p>
              </div>
            </div>
          ))}
          {artists.length === 0 && (
            <p className="section-sub">Artists will appear here soon.</p>
          )}
        </div>
      </section>

      {/* Guestbook */}
      <section className="expo-section" data-animate="fade-up">
        <h2 className="section-header">Guestbook</h2>
        <p className="section-sub">
          Leave a thoughtful note for the artists…
        </p>
        <form className="guestbook-form" onSubmit={handlePostNote}>
          <textarea
            value={guestbookInput}
            onChange={(e) => setGuestbookInput(e.target.value)}
            placeholder="Share your reflections on the exhibition."
          />
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            Post
          </button>
        </form>

        <div className="guestbook-notes">
          {notes.map((n) => (
            <div key={n.id} className="guestbook-note" data-animate="fade-up">
              <p>{n.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ArtworkModal
        open={!!selectedArtwork}
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </div>
  );
};

export default ExhibitionPage;
