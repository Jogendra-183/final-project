// ArtCard.jsx
import React from "react";
import { useUI } from "../context/uiContext.jsx";

const ArtCard = ({
  id,
  title,
  artist,
  imageUrl,
  price,
  status = "For Sale",
  onBuy,
  onSell,
  onPreview,
}) => {
  const { favorites, toggleFavorite } = useUI();
  const isFavorite = favorites.includes(id);

  const isSold = status === "Sold";

  return (
    <div className="art-card" data-animate="fade-up">
      <div
        className="art-image-wrapper"
        onClick={onPreview}
        style={{ cursor: "zoom-in" }}
      >
        <img src={imageUrl} alt={title} className="art-image" />
        <div className="art-chip-row">
          <span className={`status-pill ${isSold ? "pill-sold" : "pill-sale"}`}>
            {status}
          </span>
          <button
            type="button"
            className={`favorite-chip ${isFavorite ? "favorite-chip-active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(id);
            }}
          >
            {isFavorite ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>

      <div className="art-info">
        <h3 className="art-title">{title}</h3>
        <p className="art-artist">{artist}</p>

        {typeof price === "number" && (
          <p className="art-price">₹{price.toLocaleString()}</p>
        )}

        <div className="art-actions-row">
          <select
            className="art-intent-select"
            defaultValue={isSold ? "view" : "buy"}
            onClick={(e) => e.stopPropagation()}
          >
            <option value="buy">Buy for personal collection</option>
            <option value="license">License for digital use</option>
            <option value="gallery">Acquire for gallery</option>
            <option value="view">Just viewing</option>
          </select>

          <div className="art-actions-buttons">
            <button
              type="button"
              className="btn btn-secondary chip-btn"
              disabled={isSold}
              onClick={(e) => {
                e.stopPropagation();
                onBuy && onBuy();
              }}
            >
              {isSold ? "Sold" : "Buy"}
            </button>

            <button
              type="button"
              className="btn btn-tertiary chip-btn"
              onClick={(e) => {
                e.stopPropagation();
                onSell && onSell();
              }}
            >
              Sell
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtCard;
