import React, { useEffect, useState } from "react";
import { fileUrl, getCurrentBrochure } from "../lib/pb";

export default function Brochure() {
  const [doc, setDoc] = useState(null);

  useEffect(() => {
    getCurrentBrochure().then(setDoc).catch(() => {});
  }, []);

  const pdfUrl = doc?.file ? fileUrl(doc, doc.file) : "";

  return (
    <div>
      <p className="eyebrow">06 // DOCUMENTATION</p>
      <h1 className="page-title">{doc?.title || "Official Brochure"}</h1>
      <p className="muted" style={{ marginBottom: "1.5rem", maxWidth: "680px" }}>
        {doc?.description || "View or download the official ARES Labs NITK brochure."}
      </p>

      {pdfUrl ? (
        <>
          <div style={{ marginBottom: "1rem" }}>
            <a href={pdfUrl} download className="btn btn-primary">
              Download PDF ↗
            </a>
          </div>
          <iframe
            src={pdfUrl}
            title="ARES Labs NITK Brochure"
            style={{ width: "100%", height: "780px", border: "1px solid var(--border)", background: "#111" }}
          />
        </>
      ) : (
        <div className="panel mono muted">
          No brochure PDF uploaded yet. Upload the new ARES Labs NITK brochure in <code>/cms</code> or PocketBase <code>/_/</code> under the <code>documents</code> collection (<code>doc_type = brochure</code>).
        </div>
      )}
    </div>
  );
}

