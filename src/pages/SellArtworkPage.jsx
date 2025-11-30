// src/pages/SellArtworkPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import apiService from "../services/apiService.js";

const SellArtworkPage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState([]);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showSellModal, setShowSellModal] = useState(false);

  // Sell form states
  const [sellerName, setSellerName] = useState(user?.fullName || "");
  const [sellerEmail, setSellerEmail] = useState(user?.email || "");
  const [askingPrice, setAskingPrice] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState("Excellent");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const getArtworks = async () => {
      setIsLoading(true);
      try {
        const response = await apiService.get("/artworks");
        setArtworks(response.data);
      } catch (error) {
        console.error("Failed to fetch artworks", error);
      } finally {
        setIsLoading(false);
      }
    };
    getArtworks();
  }, [isAuthenticated, navigate]);

  const handleSellClick = (artwork) => {
    setSelectedArtwork(artwork);
    setShowSellModal(true);
  };

  const handleSubmitSell = (e) => {
    e.preventDefault();
    if (!sellerName.trim() || !sellerEmail.trim() || !askingPrice.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    const sellListing = {
      artworkId: selectedArtwork.id,
      artworkTitle: selectedArtwork.title,
      imageUrl: selectedArtwork.imageUrl,
      originalArtist: selectedArtwork.artist,
      sellerName,
      sellerEmail,
      askingPrice: parseInt(askingPrice, 10),
      description,
      condition,
      date: new Date().toISOString(),
    };

    navigate("/sell-details", { state: { sellListing } });

    // Reset form
    setAskingPrice("");
    setDescription("");
    setCondition("Excellent");
    setShowSellModal(false);
  };

  return (
    <div className="sell-page">
      {/* Page Header */}
      <div className="page-header" data-animate="fade-up">
        <h1>List Your Artwork</h1>
        <p>
          Share your masterpiece with our community. Set your price and connect
          with collectors.
        </p>
      </div>

      {/* Artworks Grid */}
      <div className="grid-container">
        {isLoading ? (
          <p style={{ textAlign: "center", marginTop: "2rem", color: "#6f6457" }}>
            Loading artworks…
          </p>
        ) : artworks.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: "2rem",
              color: "#6f6457",
              gridColumn: "1 / -1",
            }}
            data-animate="fade-up"
          >
            <h3>No artworks available</h3>
            <p>Start by uploading your first artwork in the Artist Dashboard.</p>
          </div>
        ) : (
          artworks.map((item) => (
            <div key={item.id} className="sell-card" data-animate="zoom-in">
              <div className="sell-card-image">
                <img src={item.imageUrl} alt={item.title} />
              </div>
              <div className="sell-card-info">
                <h3>{item.title}</h3>
                <p className="sell-card-artist">{item.artist}</p>
                <p className="sell-card-style">{item.style}</p>
                {typeof item.price === "number" && (
                  <p className="sell-card-price">
                    Current: ₹{item.price.toLocaleString()}
                  </p>
                )}
                <button
                  className="btn btn-primary sell-btn"
                  onClick={() => handleSellClick(item)}
                >
                  List for Sale
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Sell Modal */}
      {showSellModal && selectedArtwork && (
        <div className="sell-modal-backdrop" onClick={() => setShowSellModal(false)}>
          <div
            className="sell-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sell-modal-header">
              <h2>List Artwork for Sale</h2>
              <button
                className="sell-modal-close"
                onClick={() => setShowSellModal(false)}
              >
                ×
              </button>
            </div>

            <div className="sell-modal-art">
              <img src={selectedArtwork.imageUrl} alt={selectedArtwork.title} />
              <div>
                <h3>{selectedArtwork.title}</h3>
                <p>{selectedArtwork.artist}</p>
                <p className="sell-modal-style">{selectedArtwork.style}</p>
              </div>
            </div>

            <form className="sell-form" onSubmit={handleSubmitSell}>
              <label>
                Your Name
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  value={sellerEmail}
                  onChange={(e) => setSellerEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </label>

              <label>
                Asking Price (₹)
                <input
                  type="number"
                  value={askingPrice}
                  onChange={(e) => setAskingPrice(e.target.value)}
                  placeholder="Enter price"
                  required
                />
              </label>

              <label>
                Condition
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                >
                  <option value="Excellent">Excellent</option>
                  <option value="Very Good">Very Good</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </label>

              <label>
                Description (optional)
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell potential buyers about this piece..."
                />
              </label>

              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                Continue to Listing
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellArtworkPage;
