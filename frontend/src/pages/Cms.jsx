import React, { useEffect, useState } from "react";
import {
  bulkCreateMembers,
  cmsDelete,
  cmsLogin,
  cmsLogout,
  cmsUpsert,
  getAnnouncements,
  isCmsAuthenticated,
  pb,
  promoteBatchToAlumni,
} from "../lib/pb";

export default function Cms() {
  const [authed, setAuthed] = useState(isCmsAuthenticated());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [annForm, setAnnForm] = useState({ title: "", summary: "", is_pinned: false });
  const [bulkText, setBulkText] = useState("");
  const [promoteYear, setPromoteYear] = useState("2027");
  const [brochureFile, setBrochureFile] = useState(null);

  const loadData = () => {
    getAnnouncements().then(setAnnouncements).catch(() => {});
  };

  useEffect(() => {
    if (authed) loadData();
  }, [authed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await cmsLogin(email, password);
      setAuthed(true);
      setStatusMsg("Authenticated.");
    } catch {
      setStatusMsg("Login failed. Check PocketBase superuser credentials.");
    }
  };

  const handleAddAnnouncement = async (e) => {
    e.preventDefault();
    await cmsUpsert("announcements", null, {
      ...annForm,
      published_at: new Date().toISOString(),
      is_published: true,
    });
    setAnnForm({ title: "", summary: "", is_pinned: false });
    loadData();
    setStatusMsg("Announcement published.");
  };

  const handleBulkMembers = async (e) => {
    e.preventDefault();
    // Format per line: Name, Role, Subsystem, BatchYear
    const rows = bulkText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, role = "Member", subsystem = "EC&P Team", batch_year = "2029"] = line
          .split(",")
          .map((s) => s.trim());
        return { name, role, subsystem, batch_year: Number(batch_year) || 2029 };
      });
    const created = await bulkCreateMembers(rows);
    setBulkText("");
    setStatusMsg(`Added ${created.length} members.`);
  };

  const handlePromoteBatch = async () => {
    const updated = await promoteBatchToAlumni(promoteYear);
    setStatusMsg(`Promoted ${updated.length} members from Batch ${promoteYear} to Alumni.`);
  };

  const handleBrochureUpload = async (e) => {
    e.preventDefault();
    if (!brochureFile) return;
    const fd = new FormData();
    fd.append("title", "ARES Labs NITK Brochure");
    fd.append("doc_type", "brochure");
    fd.append("season_year", String(new Date().getFullYear()));
    fd.append("is_current", "true");
    fd.append("is_published", "true");
    fd.append("file", brochureFile);
    await pb.collection("documents").create(fd);
    setBrochureFile(null);
    setStatusMsg("Brochure uploaded and set as current.");
  };

  if (!authed) {
    return (
      <div style={{ maxWidth: "440px", margin: "2rem auto" }}>
        <p className="eyebrow">08 // ADMIN CONSOLE</p>
        <h1 className="page-title" style={{ fontSize: "2.2rem" }}>CMS Login</h1>
        <form onSubmit={handleLogin} className="panel" style={{ display: "grid", gap: "0.75rem" }}>
          <input
            className="field-input"
            type="email"
            placeholder="PocketBase Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="field-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary">Authenticate</button>
          {statusMsg && <p className="mono accent" style={{ fontSize: "0.78rem" }}>{statusMsg}</p>}
        </form>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <p className="eyebrow">08 // CMS CONSOLE</p>
          <h1 className="page-title" style={{ fontSize: "2.5rem" }}>ARES Control</h1>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <a href="/_/" target="_blank" rel="noreferrer" className="btn">Open Full PocketBase UI ↗</a>
          <button type="button" className="btn" onClick={() => { cmsLogout(); setAuthed(false); }}>Logout</button>
        </div>
      </div>

      {statusMsg && <div className="panel mono accent" style={{ marginBottom: "1.5rem" }}>{statusMsg}</div>}

      <div className="two-col">
        {/* Announcements */}
        <section className="panel" style={{ display: "grid", gap: "0.75rem" }}>
          <h2 style={{ fontFamily: "var(--display)" }}>Post Announcement</h2>
          <form onSubmit={handleAddAnnouncement} style={{ display: "grid", gap: "0.65rem" }}>
            <input
              className="field-input"
              placeholder="Title"
              value={annForm.title}
              onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })}
              required
            />
            <textarea
              className="field-input"
              rows={2}
              placeholder="Summary"
              value={annForm.summary}
              onChange={(e) => setAnnForm({ ...annForm, summary: e.target.value })}
              required
            />
            <label className="mono muted" style={{ fontSize: "0.78rem", display: "flex", gap: "0.5rem" }}>
              <input
                type="checkbox"
                checked={annForm.is_pinned}
                onChange={(e) => setAnnForm({ ...annForm, is_pinned: e.target.checked })}
              />
              Pin to top
            </label>
            <button type="submit" className="btn btn-primary">Publish</button>
          </form>
          <div style={{ marginTop: "0.5rem", display: "grid", gap: "0.4rem" }}>
            {announcements.map((a) => (
              <div key={a.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                <span>{a.title}</span>
                <button
                  type="button"
                  className="mono accent"
                  onClick={async () => { await cmsDelete("announcements", a.id); loadData(); }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Bulk Members + Batch Promotion */}
        <section className="panel" style={{ display: "grid", gap: "1rem" }}>
          <h2 style={{ fontFamily: "var(--display)" }}>Bulk Add Members</h2>
          <form onSubmit={handleBulkMembers} style={{ display: "grid", gap: "0.65rem" }}>
            <textarea
              className="field-input mono"
              rows={4}
              placeholder={"One per line: Name, Role, Subsystem, BatchYear\nJane Doe, Member, EC&P Team, 2029"}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">Import Members</button>
          </form>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
            <h3 style={{ fontFamily: "var(--display)", marginBottom: "0.5rem" }}>Promote Batch → Alumni</h3>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                className="field-input"
                value={promoteYear}
                onChange={(e) => setPromoteYear(e.target.value)}
                placeholder="Batch Year (e.g. 2027)"
              />
              <button type="button" className="btn" onClick={handlePromoteBatch}>Promote</button>
            </div>
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
            <h3 style={{ fontFamily: "var(--display)", marginBottom: "0.5rem" }}>Upload Brochure PDF</h3>
            <form onSubmit={handleBrochureUpload} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setBrochureFile(e.target.files?.[0] || null)}
                required
              />
              <button type="submit" className="btn btn-primary">Upload</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

