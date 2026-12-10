import React, { useEffect, useState } from "react";
import { fileUrl, getGalleryItems } from "../lib/pb";

const CATEGORIES = ["all", "competition", "bots", "workshop", "team", "other"];

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("all");
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    getGalleryItems(category === "all" ? "" : category)
      .then(setItems)
      .catch(() => setItems([]));
  }, [category]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setActiveIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, items.length]);

  return (
    <div>
      <p className="eyebrow">04 // VISUAL ARCHIVE</p>
      <h1 className="page-title">Gallery</h1>
      <p className="muted" style={{ marginBottom: "1.5rem" }}>
        Contact-sheet archive of bots, workshops, and competition runs. Click any frame to inspect.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`pill ${category === c ? "active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="panel mono muted">
          No gallery items loaded yet. Start PocketBase and run <code>npm run bootstrap</code> in <code>backend/</code> to seed all 24 photos.
        </div>
      ) : (
        <div className="gallery-grid">
          {items.map((item, idx) => (
            <div key={item.id} className="gallery-card" onClick={() => setActiveIdx(idx)}>
              <img src={fileUrl(item, item.image)} alt={item.title || `Frame ${idx + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      )}

      {activeIdx !== null && items[activeIdx] && (
        <div className="lightbox" onClick={() => setActiveIdx(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{ textAlign: "center" }}>
            <img src={fileUrl(items[activeIdx], items[activeIdx].image)} alt={items[activeIdx].title || ""} />
            <div className="mono muted" style={{ marginTop: "0.75rem", fontSize: "0.8rem" }}>
              {items[activeIdx].title} · [{activeIdx + 1}/{items.length}] · ESC to close, ←/→ to navigate
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

