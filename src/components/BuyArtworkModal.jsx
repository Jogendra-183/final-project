// src/components/BuyArtworkModal.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BuyArtworkModal = ({ artwork, open, onClose, onSubmit }) => {
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerNote, setBuyerNote] = useState("");
  const navigate = useNavigate();

  if (!open || !artwork) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerEmail.trim()) return;

    const order = {
      artworkId: artwork.id,
      artworkTitle: artwork.title,
      imageUrl: artwork.imageUrl,
      artist: artwork.artist,
      price: artwork.price,
      buyerName,
      buyerEmail,
      buyerNote,
      date: new Date().toISOString(),
    };

    onSubmit?.(order);

    setBuyerName("");
    setBuyerEmail("");
    setBuyerNote("");
    onClose();

    // Navigate to purchase details page with order data
    navigate("/purchase-details", { state: { order } });
  };

  return (
    <div className="buy-modal-backdrop" onClick={onClose}>
      <div className="buy-modal" onClick={(e) => e.stopPropagation()}>
        <div className="buy-modal-header">
          <h2>Purchase Artwork</h2>
          <button className="buy-modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="buy-modal-art">
          <img src={artwork.imageUrl} alt={artwork.title} />
          <div>
            <h3>{artwork.title}</h3>
            <p>{artwork.artist}</p>
            {typeof artwork.price === "number" && (
              <p className="buy-modal-price">
                ₹{artwork.price.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        <form className="buy-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Note for the artist (optional)
            <textarea
              value={buyerNote}
              onChange={(e) => setBuyerNote(e.target.value)}
              placeholder="Share how you plan to experience this piece."
            />
          </label>

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            Confirm Purchase
          </button>
        </form>
      </div>
    </div>
  );
};

export default BuyArtworkModal;
