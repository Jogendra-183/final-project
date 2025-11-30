// src/pages/SellDetails.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SellDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const sellListing = location.state?.sellListing;

  if (!sellListing) {
    return (
      <div className="sell-details-page">
        <div className="sell-details-card" data-animate="fade-up">
          <h2>No listing data</h2>
          <p>The listing details could not be found.</p>
          <button className="btn btn-secondary" onClick={() => navigate("/sell")}>
            Back to Listings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sell-details-page">
      <div className="sell-details-card" data-animate="fade-up">
        <h1 className="sell-details-title">Listing Confirmation</h1>
        <p className="sell-details-sub">
          Your artwork listing has been created successfully, {sellListing.sellerName}.
          Collectors can now view your work.
        </p>

        <div className="sell-details-section">
          <h3>Artwork Details</h3>
          <div className="sell-details-art">
            <img src={sellListing.imageUrl} alt={sellListing.artworkTitle} />
            <div>
              <p className="sell-details-art-title">{sellListing.artworkTitle}</p>
              <p className="sell-details-art-artist">by {sellListing.originalArtist}</p>
              <p className="sell-details-art-price">
                Asking Price: ₹{sellListing.askingPrice.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="sell-details-section">
          <h3>Your Information</h3>
          <div className="sell-details-grid">
            <div>
              <span className="detail-label">Seller Name</span>
              <span className="detail-value">{sellListing.sellerName}</span>
            </div>
            <div>
              <span className="detail-label">Email</span>
              <span className="detail-value">{sellListing.sellerEmail}</span>
            </div>
            <div>
              <span className="detail-label">Condition</span>
              <span className="detail-value">{sellListing.condition}</span>
            </div>
            {sellListing.description && (
              <div style={{ gridColumn: "1 / -1" }}>
                <span className="detail-label">Description</span>
                <p className="detail-value">{sellListing.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="sell-details-footer-actions">
          <button className="btn btn-secondary" onClick={() => navigate("/sell")}>
            List Another Artwork
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Back to Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellDetails;
