// src/pages/PurchaseDetails.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PurchaseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="purchase-page">
        <div className="purchase-card" data-animate="fade-up">
          <h2>No purchase data</h2>
          <p>The purchase details could not be found.</p>
          <button className="btn btn-secondary" onClick={() => navigate("/")}>
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="purchase-page">
      <div className="purchase-card" data-animate="fade-up">
        <h1 className="purchase-title">Purchase Details</h1>
        <p className="purchase-sub">
          Thank you, {order.buyerName}. Your interest in this artwork has been
          recorded.
        </p>

        <div className="purchase-section">
          <h3>Artwork</h3>
          <div className="purchase-art">
            <img src={order.imageUrl} alt={order.artworkTitle} />
            <div>
              <p className="purchase-art-title">{order.artworkTitle}</p>
              <p className="purchase-art-artist">{order.artist}</p>
              <p className="purchase-art-price">
                ₹{order.price.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="purchase-section">
          <h3>Buyer Information</h3>
          <div className="purchase-details-grid">
            <div>
              <span className="detail-label">Name</span>
              <span className="detail-value">{order.buyerName}</span>
            </div>
            <div>
              <span className="detail-label">Email</span>
              <span className="detail-value">{order.buyerEmail}</span>
            </div>
            {order.buyerNote && (
              <div className="detail-note">
                <span className="detail-label">Message to Artist</span>
                <p className="detail-value">{order.buyerNote}</p>
              </div>
            )}
          </div>
        </div>

        <div className="purchase-footer-actions">
          <button className="btn btn-secondary" onClick={() => navigate("/")}>
            Back to Gallery
          </button>
        </div>
      </div>
    </div>
  );
};

export default PurchaseDetails;
