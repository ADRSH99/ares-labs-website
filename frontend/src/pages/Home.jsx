import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAnnouncements,
  getPagesByGroup,
  getSiteSettings,
  getSponsors,
  submitContact,
} from "../lib/pb";
import {
  FALLBACK_ANNOUNCEMENTS,
  FALLBACK_SETTINGS,
  FALLBACK_SPONSORS,
} from "../lib/fallbackData";

const ROUTE_INDEX = [
  { code: "01", title: "Our Previous Endeavours", desc: "Robocon seasons 2022–2026, bots & reports", to: "/endeavours" },
  { code: "02", title: "Active Team Roster", desc: "Core, EC&P, Mechanical & Support subsystems", to: "/team" },
  { code: "03", title: "Alumni Network", desc: "Graduating batches & past leadership", to: "/alumni" },
  { code: "04", title: "Visual Archive", desc: "Workshop, competition & lab gallery", to: "/gallery" },
  { code: "05", title: "Sponsors & Partners", desc: "Current partners & past Robocon sponsors", to: "/sponsors" },
  { code: "06", title: "Official Brochure", desc: "View & download latest ARES Labs PDF", to: "/brochure" },
  { code: "07", title: "Recruitments", desc: "Subsystem onboarding & intake status", to: "/recs" },
  { code: "08", title: "CMS Console", desc: "Manage announcements, batches & pages", to: "/cms" },
];

export default function Home() {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [announcements, setAnnouncements] = useState(FALLBACK_ANNOUNCEMENTS);
  const [aboutPages, setAboutPages] = useState([]);
  const [sponsors, setSponsors] = useState(FALLBACK_SPONSORS);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    getSiteSettings().then((s) => s && setSettings(s)).catch(() => {});
    getAnnouncements().then((a) => a.length && setAnnouncements(a)).catch(() => {});
    getPagesByGroup("about").then(setAboutPages).catch(() => {});
    getSponsors().then((sp) => (sp.current.length || sp.previous.length) && setSponsors(sp)).catch(() => {});
  }, []);

  const handleContact = async (e) => {
    e.preventDefault();
    try {
      await submitContact(form);
      setForm({ name: "", email: "", message: "" });
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    } catch {
      alert("Could not reach PocketBase. Start backend to save submissions.");
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <p className="eyebrow">NITK SURATHKAL // EST. 2017 → EVOLVED 2026</p>
        <h1 className="hero-title">ARES LABS</h1>
        <p className="hero-subtitle">
          Artificial Intelligence, Robotics &amp; Electronic Systems Labs NITK
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <Link to="/endeavours" className="btn btn-primary">
            Explore Previous Endeavours ↗
          </Link>
          <Link to="/team" className="btn">
            View Team Roster
          </Link>
          <Link to="/brochure" className="btn">
            Read Brochure
          </Link>
        </div>
      </section>

      {/* Live Announcements */}
      {announcements.length > 0 && (
        <section style={{ marginTop: "2.5rem" }}>
          <div className="section-head">
            <h2>DISPATCH // ANNOUNCEMENTS</h2>
            <span className="mono muted" style={{ fontSize: "0.75rem" }}>
              LIVE FROM POCKETBASE
            </span>
          </div>
          <div className="two-col">
            {announcements.slice(0, 2).map((a) => (
              <article key={a.id} className="panel">
                <div className="mono accent" style={{ fontSize: "0.72rem", marginBottom: "0.4rem" }}>
                  {a.is_pinned ? "PINNED // " : ""}
                  {String(a.published_at || "").slice(0, 10)}
                </div>
                <h3 style={{ marginBottom: "0.4rem" }}>{a.title}</h3>
                <p className="muted" style={{ fontSize: "0.9rem", lineHeight: 1.5 }}>
                  {a.summary}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Connected Directory / Index */}
      <section style={{ marginTop: "3rem" }}>
        <div className="section-head">
          <h2>SYSTEM DIRECTORY</h2>
          <span className="mono muted" style={{ fontSize: "0.75rem" }}>
            ALL MODULES CONNECTED
          </span>
        </div>
        <div className="index-grid">
          {ROUTE_INDEX.map((item) => (
            <Link key={item.to} to={item.to} className="index-tile">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mono accent" style={{ fontSize: "0.78rem" }}>[{item.code}]</span>
                <span className="mono tile-arrow">↗</span>
              </div>
              <div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.3rem" }}>{item.title}</h3>
                <p className="muted" style={{ fontSize: "0.82rem", lineHeight: 1.4 }}>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Story & Vision */}
      <section style={{ marginTop: "3rem" }} className="two-col">
        <div className="panel">
          <p className="eyebrow">01 // EVOLUTION</p>
          <h2 style={{ fontFamily: "var(--display)", marginBottom: "0.75rem" }}>
            From CSD Robocon to ARES Labs
          </h2>
          {aboutPages.length > 0 ? (
            <div
              className="muted"
              style={{ lineHeight: 1.65, fontSize: "0.92rem" }}
              dangerouslySetInnerHTML={{ __html: aboutPages[0].body }}
            />
          ) : (
            <p className="muted" style={{ lineHeight: 1.65, fontSize: "0.92rem" }}>
              Founded in 2017 as CSD Robocon NITK, our interdisciplinary engineering collective has
              represented NITK Surathkal at ABU Robocon since 2018. As ARES Labs NITK, we combine
              artificial intelligence, autonomous robotics, and custom electronic systems.
            </p>
          )}
        </div>

        <div className="panel">
          <p className="eyebrow">02 // CONTACT &amp; INQUIRIES</p>
          <h2 style={{ fontFamily: "var(--display)", marginBottom: "0.75rem" }}>Get in Touch</h2>
          <form onSubmit={handleContact} style={{ display: "grid", gap: "0.75rem" }}>
            <input
              className="field-input"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              className="field-input"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <textarea
              className="field-input"
              rows={3}
              placeholder="Message or sponsorship inquiry..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
            />
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <button type="submit" className="btn btn-primary">Send Message</button>
              {sent && <span className="mono accent" style={{ fontSize: "0.78rem" }}>✓ Saved</span>}
            </div>
          </form>
        </div>
      </section>

      {/* Sponsors Strip */}
      <section style={{ marginTop: "3rem" }}>
        <div className="section-head">
          <h2>SPONSORS &amp; PREVIOUS PARTNERS</h2>
          <Link to="/sponsors" className="mono accent" style={{ fontSize: "0.78rem" }}>
            FULL LIST + ENDOWMENT ↗
          </Link>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
          {[...sponsors.current, ...sponsors.previous].map((sp) => (
            <span key={sp.id} className="pill">
              {sp.name} {sp.season_year ? `(${sp.season_year})` : ""}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

