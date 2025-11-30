// src/components/Lightbox.jsx
import React from 'react';
import AccessibleModal from './AccessibleModal.jsx';

const Lightbox = ({ open, onClose, artwork }) => {
  if (!open || !artwork) return null;
  return (
    <AccessibleModal open={open} onClose={onClose} labelledBy="lb-title" className="lb-modal">
      <div className="lb-dialog" data-animate="zoom-in">
        <button className="lb-close btn btn-secondary" onClick={onClose} aria-label="Close">Close ✕</button>
        <div className="lb-media">
          <img src={artwork.imageUrl} alt={artwork.title || 'Artwork'} />
        </div>
        <div className="lb-meta">
          <h2 id="lb-title">{artwork.title}</h2>
          <p className="lb-artist">by {artwork.artist}</p>
          <div className="lb-tags">
            <span className="status-badge status-for-sale">{artwork.status}</span>
            <span className="status-badge">{artwork.style}</span>
            {artwork.price != null && <span className="status-badge">{new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(artwork.price)}</span>}
          </div>
          <p className="lb-desc">A curated piece from our premium collection.</p>
        </div>
      </div>
    </AccessibleModal>
  );
};

export default Lightbox;
