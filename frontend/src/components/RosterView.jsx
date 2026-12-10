import React, { useState } from "react";
import { fileUrl } from "../lib/pb";

/**
 * Shared interactive roster matrix for both Team & Alumni:
 * - Filter tabs + live search
 * - Cursor-following floating portrait preview on row hover
 * - Click row to expand inline contact/bio spec sheet
 */
export default function RosterView({ eyebrow, title, subtitle, groups, groupLabelPrefix = "" }) {
  const keys = Object.keys(groups);
  const [activeGroup, setActiveGroup] = useState("ALL");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [hoverMember, setHoverMember] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const visibleEntries = [];
  for (const key of keys) {
    if (activeGroup !== "ALL" && key !== activeGroup) continue;
    for (const m of groups[key] || []) {
      const q = query.trim().toLowerCase();
      if (q && !`${m.name} ${m.role} ${m.subsystem}`.toLowerCase().includes(q)) continue;
      visibleEntries.push({ ...m, groupKey: key });
    }
  }

  const hoverPhotoUrl = hoverMember?.photo ? fileUrl(hoverMember, hoverMember.photo) : "";

  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="muted" style={{ marginBottom: "2rem", maxWidth: "680px" }}>{subtitle}</p>

      {/* Filter Bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem", alignItems: "center" }}>
        <button
          type="button"
          className={`pill ${activeGroup === "ALL" ? "active" : ""}`}
          onClick={() => setActiveGroup("ALL")}
        >
          All ({keys.reduce((acc, k) => acc + (groups[k]?.length || 0), 0)})
        </button>
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            className={`pill ${activeGroup === k ? "active" : ""}`}
            onClick={() => setActiveGroup(k)}
          >
            {groupLabelPrefix}{k} ({groups[k]?.length || 0})
          </button>
        ))}
        <input
          className="field-input"
          style={{ maxWidth: "240px", marginLeft: "auto", padding: "0.4rem 0.7rem" }}
          placeholder="Search name or role..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Interactive Spec-Sheet Rows */}
      <div className="roster-list">
        {visibleEntries.map((m, idx) => {
          const isExpanded = expandedId === m.id;
          return (
            <div key={m.id || `${m.name}-${idx}`}>
              <div
                className="roster-row"
                onClick={() => setExpandedId(isExpanded ? null : m.id)}
                onMouseEnter={() => setHoverMember(m)}
                onMouseLeave={() => setHoverMember(null)}
                onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
              >
                <span className="mono muted" style={{ fontSize: "0.78rem" }}>
                  [{String(idx + 1).padStart(2, "0")}]
                </span>
                <span className="roster-name" style={{ fontWeight: 600 }}>{m.name}</span>
                <span className="muted roster-hide-sm" style={{ fontSize: "0.9rem" }}>{m.role}</span>
                <span className="mono muted roster-hide-sm" style={{ fontSize: "0.75rem" }}>
                  {groupLabelPrefix}{m.groupKey}
                </span>
                <span className="mono accent" style={{ fontSize: "0.75rem" }}>
                  {isExpanded ? "−" : "+"}
                </span>
              </div>

              {isExpanded && (
                <div
                  className="panel"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "1.25rem",
                    alignItems: "center",
                    borderTop: "none",
                  }}
                >
                  {m.photo && (
                    <img
                      src={fileUrl(m, m.photo)}
                      alt={m.name}
                      style={{ width: "84px", height: "84px", objectFit: "cover", border: "1px solid var(--border)" }}
                    />
                  )}
                  <div style={{ flex: 1, minWidth: "220px" }}>
                    <div className="mono accent" style={{ fontSize: "0.72rem" }}>
                      {m.role} · Batch {m.batch_year || "—"}
                    </div>
                    {m.bio && <p className="muted" style={{ marginTop: "0.4rem", fontSize: "0.88rem" }}>{m.bio}</p>}
                    <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.65rem" }}>
                      {m.linkedin && (
                        <a href={m.linkedin} target="_blank" rel="noreferrer" className="pill">
                          LinkedIn ↗
                        </a>
                      )}
                      {m.github && (
                        <a href={m.github} target="_blank" rel="noreferrer" className="pill">
                          GitHub ↗
                        </a>
                      )}
                      {m.email && (
                        <a href={`mailto:${m.email}`} className="pill">
                          Email ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Cursor-following portrait preview */}
      {hoverPhotoUrl && (
        <img
          src={hoverPhotoUrl}
          alt={hoverMember.name}
          className="floating-portrait"
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
        />
      )}
    </div>
  );
}

