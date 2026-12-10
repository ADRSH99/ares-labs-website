import React, { useEffect, useState } from "react";
import { getSiteSettings } from "../lib/pb";
import { FALLBACK_SETTINGS } from "../lib/fallbackData";

export default function Recruit() {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);

  useEffect(() => {
    getSiteSettings().then((s) => s && setSettings(s)).catch(() => {});
  }, []);

  const links = Array.isArray(settings.recruitment_links) ? settings.recruitment_links : [];

  return (
    <div>
      <p className="eyebrow">07 // ONBOARDING</p>
      <h1 className="page-title">{settings.recruitment_batch_title || "RECRUITMENTS"}</h1>
      <p className="muted" style={{ marginBottom: "2rem", fontSize: "1.1rem" }}>
        {settings.recruitment_subtitle} ·{" "}
        <span className="accent mono">{settings.recruitment_deadline_text}</span>
      </p>

      <div className="index-grid">
        {links.map((item, idx) => (
          <a
            key={idx}
            href={item.url || "#"}
            target={item.url ? "_blank" : undefined}
            rel="noreferrer"
            className="index-tile"
          >
            <span className="mono accent">[{String(idx + 1).padStart(2, "0")}]</span>
            <div>
              <h3>{item.label}</h3>
              {item.sublabel && <p className="muted" style={{ fontSize: "0.85rem" }}>{item.sublabel}</p>}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

