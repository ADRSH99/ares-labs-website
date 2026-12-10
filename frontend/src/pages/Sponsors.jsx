import React, { useEffect, useState } from "react";
import { fileUrl, getSiteSettings, getSponsors } from "../lib/pb";
import { FALLBACK_SETTINGS, FALLBACK_SPONSORS } from "../lib/fallbackData";

export default function Sponsors() {
  const [sponsors, setSponsors] = useState(FALLBACK_SPONSORS);
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);

  useEffect(() => {
    getSponsors().then((sp) => (sp.current.length || sp.previous.length) && setSponsors(sp)).catch(() => {});
    getSiteSettings().then((s) => s && setSettings(s)).catch(() => {});
  }, []);

  const renderGrid = (list) => (
    <div className="index-grid" style={{ marginTop: "1rem" }}>
      {list.map((sp) => (
        <div key={sp.id} className="index-tile">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="mono accent" style={{ fontSize: "0.72rem" }}>
              {sp.role_label || "PARTNER"}
            </span>
            {sp.season_year && (
              <span className="mono muted" style={{ fontSize: "0.72rem" }}>{sp.season_year}</span>
            )}
          </div>
          {sp.logo && (
            <img
              src={fileUrl(sp, sp.logo)}
              alt={sp.name}
              style={{ maxHeight: "48px", maxWidth: "150px", objectFit: "contain", filter: "brightness(1.05)" }}
            />
          )}
          <div style={{ fontWeight: 600 }}>{sp.name}</div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <p className="eyebrow">05 // PARTNERSHIPS</p>
      <h1 className="page-title">Sponsors &amp; Endowment</h1>

      {sponsors.current.length > 0 && (
        <section style={{ marginTop: "2rem" }}>
          <div className="section-head">
            <h2>CURRENT SPONSORS</h2>
            <span className="mono accent" style={{ fontSize: "0.75rem" }}>ARES LABS NITK</span>
          </div>
          {renderGrid(sponsors.current)}
        </section>
      )}

      <section style={{ marginTop: "2.5rem" }}>
        <div className="section-head">
          <h2>PREVIOUS SEASON SPONSORS</h2>
          <span className="mono muted" style={{ fontSize: "0.75rem" }}>CRN / ROBOCON LEGACY</span>
        </div>
        {renderGrid(sponsors.previous)}
      </section>

      <section className="panel" style={{ marginTop: "3rem" }}>
        <p className="eyebrow">ENDOWMENT FUND</p>
        <h2 style={{ fontFamily: "var(--display)", marginBottom: "0.75rem" }}>
          {settings.endowment_account_name}
        </h2>
        <div className="mono muted" style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem" }}>
          <div>Account: {settings.endowment_account_number}</div>
          <div>Branch: {settings.endowment_branch}</div>
          <div>IFSC: {settings.endowment_ifsc}</div>
          <div className="accent" style={{ marginTop: "0.4rem" }}>{settings.endowment_tax_note}</div>
        </div>
      </section>
    </div>
  );
}

