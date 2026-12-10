import React from "react";
import { NavLink, Link } from "react-router-dom";
import CursorField from "./CursorField";

const NAV_ITEMS = [
  { to: "/", label: "Index" },
  { to: "/endeavours", label: "Endeavours" },
  { to: "/team", label: "Team" },
  { to: "/alumni", label: "Alumni" },
  { to: "/gallery", label: "Gallery" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/brochure", label: "Brochure" },
  { to: "/recs", label: "Recruit" },
  { to: "/cms", label: "CMS" },
];

export default function Layout({ children }) {
  return (
    <>
      <CursorField />
      <div className="shell">
        <header className="topbar">
          <Link to="/" className="brand">
            <span className="brand-dot" />
            <span>ARES LABS // NITK</span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>

        <main className="main-wrap">{children}</main>

        <footer className="footer">
          <span>ARES LABS NITK — Artificial Intelligence, Robotics & Electronic Systems</span>
          <span>NITK Surathkal, Karnataka · Self-Hosted PocketBase + Vite</span>
        </footer>
      </div>
    </>
  );
}

