 // src/components/ArtworkPreview.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const ArtworkPreview = ({ artwork, onClose, onBuy }) => {
  const navigate = useNavigate();

  if (!artwork) return null;

  const handleContactArtist = () => {
    if (onBuy) {
      onBuy(); // Opens the BuyArtworkModal
    }
  };

  return (
    <div
      className="lightbox-overlay"
      onClick={onClose}
      style={{ display: artwork ? "flex" : "none" }}
    >
      <div
        className="lightbox-container"
        onClick={(e) => e.stopPropagation()}
        data-animate="zoom-in"
      >
        <button className="lightbox-close" onClick={onClose}>
          ×
        </button>

        <div className="lightbox-content">
          <div className="lightbox-image">
            <img src={artwork.imageUrl} alt={artwork.title} />
          </div>

          <div className="lightbox-details">
            <h2 className="lightbox-title">{artwork.title}</h2>
            <p className="lightbox-artist">By {artwork.artist}</p>

            {artwork.style && (
              <p className="lightbox-style">{artwork.style}</p>
            )}

            {typeof artwork.price === "number" && (
              <p className="lightbox-price">
                Price: ₹{artwork.price.toLocaleString()}
              </p>
            )}

            {artwork.status && (
              <p className="lightbox-status">{artwork.status}</p>
            )}

            <div className="lightbox-actions">
              <button
                className="btn btn-primary"
                onClick={handleContactArtist}
              >
                Contact Artist to Purchase
              </button>
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtworkPreview;
