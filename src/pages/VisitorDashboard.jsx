// src/pages/VisitorDashboard.jsx
import React, { useState, useEffect } from "react";
import ArtCard from "../components/ArtCard.jsx";
import ArtworkPreview from "../components/ArtworkPreview.jsx";
import BuyArtworkModal from "../components/BuyArtworkModal.jsx";
import apiService from "../services/apiService.js";

const VisitorDashboard = () => {
  const [artworks, setArtworks] = useState([]);
  const [filteredArtworks, setFilteredArtworks] = useState([]);

  // Filter states
  const [search, setSearch] = useState("");
  const [styleFilter, setStyleFilter] = useState("All");
  const [maxPrice, setMaxPrice] = useState("0");
  const [sortBy, setSortBy] = useState("default");
  const [availability, setAvailability] = useState("All");

  // Modal states
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [buyArtwork, setBuyArtwork] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load artworks on mount
  useEffect(() => {
    const getArtworks = async () => {
      setIsLoading(true);
      try {
        const response = await apiService.get("/artworks");
        setArtworks(response.data);
        setFilteredArtworks(response.data);
      } catch (error) {
        console.error("Failed to fetch artworks", error);
      } finally {
        setIsLoading(false);
      }
    };
    getArtworks();
  }, []);

  // Apply filters whenever any filter state changes
  useEffect(() => {
    let filtered = [...artworks];

    // Search filter
    if (search.trim() !== "") {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.artist.toLowerCase().includes(q) ||
          item.style.toLowerCase().includes(q)
      );
    }

    // Style filter
    if (styleFilter !== "All") {
      filtered = filtered.filter((item) => item.style === styleFilter);
    }

    // Availability filter
    if (availability !== "All") {
      filtered = filtered.filter((item) => item.status === availability);
    }

    // Price filter
    if (maxPrice !== "0") {
      filtered = filtered.filter((item) => item.price <= parseInt(maxPrice, 10));
    }

    // Sorting
    if (sortBy === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      filtered.sort((a, b) => b.id - a.id);
    }

    setFilteredArtworks(filtered);
  }, [search, styleFilter, maxPrice, sortBy, availability, artworks]);

  return (
    <div className="visitor-page">
      {/* Page Header */}
      <div className="page-header" data-animate="fade-up">
        <h1>Gallery</h1>
        <p>
          Explore curated artworks. Filter by style, search, sort, and view in full
          screen.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="gallery-filters" data-animate="fade-up">
        <div className="filter-group">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search title, artist, style..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label>Style</label>
          <select
            value={styleFilter}
            onChange={(e) => setStyleFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All</option>
            <option value="Modern">Modern</option>
            <option value="Abstract">Abstract</option>
            <option value="Impressionism">Impressionism</option>
            <option value="Realism">Realism</option>
            <option value="Pop Art">Pop Art</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="default">Recommended</option>
            <option value="priceLow">Price Low to High</option>
            <option value="priceHigh">Price High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Availability</label>
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="filter-select"
          >
            <option value="All">All</option>
            <option value="For Sale">For Sale</option>
            <option value="Sold">Sold</option>
          </select>
        </div>

        <div className="filter-group price-filter">
          <label>Max Price</label>
          <input
            type="range"
            min="0"
            max="5000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="price-range"
          />
          <span className="price-value">
            {maxPrice === "0" ? "Any" : `₹${Number(maxPrice).toLocaleString()}`}
          </span>
        </div>
      </div>

      {/* Results Counter */}
      <div className="results-info" data-animate="fade-up">
        <p className="results-count">
          Showing {filteredArtworks.length} of {artworks.length} artworks
        </p>
      </div>

      {/* Artwork Grid */}
      <div className="grid-container">
        {isLoading ? (
          <p style={{ textAlign: "center", marginTop: "2rem", color: "#6f6457" }}>
            Loading artworks…
          </p>
        ) : filteredArtworks.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: "2rem",
              color: "#6f6457",
              gridColumn: "1 / -1",
            }}
            data-animate="fade-up"
          >
            <h3>No artworks found</h3>
            <p>Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          filteredArtworks.map((item) => (
            <div key={item.id} data-animate="zoom-in">
              <ArtCard
                id={item.id}
                title={item.title}
                artist={item.artist}
                imageUrl={item.imageUrl}
                price={item.price}
                status={item.status}
                onBuy={() => setBuyArtwork(item)}
                onSell={() => console.log("Sell flow for", item.id)}
                onPreview={() => setSelectedArtwork(item)}
              />
            </div>
          ))
        )}
      </div>

      {/* Fullscreen Preview Modal */}
      <ArtworkPreview
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onBuy={() => {
          if (selectedArtwork) {
            setBuyArtwork(selectedArtwork);
          }
        }}
      />

      {/* Buy Artwork Modal */}
      <BuyArtworkModal
        artwork={buyArtwork}
        open={!!buyArtwork}
        onClose={() => setBuyArtwork(null)}
        onSubmit={(order) => setOrders((prev) => [order, ...prev])}
      />
    </div>
  );
};

export default VisitorDashboard;
