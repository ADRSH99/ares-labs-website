import React, { useEffect, useState } from "react";
import { fileUrl, getEndeavours } from "../lib/pb";
import { FALLBACK_ENDEAVOURS } from "../lib/fallbackData";

export default function Endeavours() {
  const [seasons, setSeasons] = useState(FALLBACK_ENDEAVOURS);
  const [selectedYear, setSelectedYear] = useState(FALLBACK_ENDEAVOURS[0].season_year);

  useEffect(() => {
    getEndeavours()
      .then((list) => {
        if (list.length > 0) {
          setSeasons(list);
          setSelectedYear(list[0].season_year);
        }
      })
      .catch(() => {});
  }, []);

  const current = seasons.find((s) => s.season_year === selectedYear) || seasons[0];
  const reportUrl = current?.season_report_pdf ? fileUrl(current, current.season_report_pdf) : "";
  const coverUrl = current?.cover_image ? fileUrl(current, current.cover_image) : "";

  return (
    <div>
      <p className="eyebrow">01 // LEGACY &amp; ROBOCON ARCHIVE</p>
      <h1 className="page-title">Our Previous Endeavours</h1>
      <p className="muted" style={{ marginBottom: "2rem", maxWidth: "700px" }}>
        Every ABU Robocon season engineered by our collective from 2022 through 2026 — themes,
        autonomous &amp; manual mechanisms, achievements, and official season reports.
      </p>

      <div className="endeavours-grid">
        {/* Season Selector Rail */}
        <aside className="season-rail" aria-label="Robocon Seasons">
          {seasons.map((s) => (
            <button
              key={s.season_year}
              type="button"
              className={`season-tab ${s.season_year === current?.season_year ? "active" : ""}`}
              onClick={() => setSelectedYear(s.season_year)}
            >
              <div>
                <div className="mono accent" style={{ fontSize: "0.78rem" }}>{s.season_year}</div>
                <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{s.theme || s.title}</div>
              </div>
              <span className="mono muted">→</span>
            </button>
          ))}
        </aside>

        {/* Active Season Detail */}
        {current && (
          <article className="panel" style={{ display: "grid", gap: "1.25rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem" }}>
              <div>
                <div className="mono accent" style={{ fontSize: "0.78rem" }}>
                  SEASON {current.season_year} · {current.host_location || "ABU ROBOCON"}
                </div>
                <h2 style={{ fontFamily: "var(--display)", fontSize: "2rem", marginTop: "0.25rem" }}>
                  {current.title} {current.theme ? `— ${current.theme}` : ""}
                </h2>
              </div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                {reportUrl && (
                  <a href={reportUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                    Season Report PDF ↗
                  </a>
                )}
                {current.video_url && (
                  <a href={current.video_url} target="_blank" rel="noreferrer" className="btn">
                    Watch Video ↗
                  </a>
                )}
              </div>
            </div>

            {coverUrl && (
              <img
                src={coverUrl}
                alt={current.title}
                style={{ width: "100%", maxHeight: "340px", objectFit: "cover", border: "1px solid var(--border)" }}
              />
            )}

            <p style={{ fontSize: "1.05rem", lineHeight: 1.6 }}>{current.summary}</p>

            {current.details && (
              <div
                className="muted"
                style={{ lineHeight: 1.65, fontSize: "0.94rem" }}
                dangerouslySetInnerHTML={{ __html: current.details }}
              />
            )}

            {Array.isArray(current.achievements) && current.achievements.length > 0 && (
              <div>
                <div className="mono accent" style={{ fontSize: "0.75rem", marginBottom: "0.5rem" }}>
                  MILESTONES &amp; ACHIEVEMENTS
                </div>
                <ul style={{ paddingLeft: "1.2rem", display: "grid", gap: "0.35rem" }} className="muted">
                  {current.achievements.map((item, i) => (
                    <li key={i}>{typeof item === "string" ? item : item.title}</li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(current.gallery_images) && current.gallery_images.length > 0 && (
              <div className="gallery-grid">
                {current.gallery_images.map((img, i) => (
                  <div key={i} className="gallery-card">
                    <img src={fileUrl(current, img)} alt={`${current.title} ${i + 1}`} loading="lazy" />
                  </div>
                ))}
              </div>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

