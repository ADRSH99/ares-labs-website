import PocketBase from "pocketbase";

const PB_BASE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_PB_URL) ||
  (typeof window !== "undefined" ? window.location.origin : "http://127.0.0.1:8090");

export const pb = new PocketBase(PB_BASE_URL);
pb.autoCancellation(false);

/**
 * Build a PocketBase file URL for a record's file field.
 */
export function fileUrl(record, filename, thumb = "") {
  if (!record || !filename) return "";
  return pb.files.getURL(record, filename, thumb ? { thumb } : undefined);
}

// ---------------------------------------------------------------------------
// Public Read APIs (for all site pages)
// ---------------------------------------------------------------------------

export async function getSiteSettings() {
  const list = await pb.collection("site_settings").getList(1, 1);
  return list.items[0] || null;
}

export async function getPageBySlug(slug) {
  return pb.collection("pages").getFirstListItem(
    pb.filter("slug = {:slug} && is_published = true", { slug })
  );
}

export async function getPagesByGroup(pageGroup) {
  return pb.collection("pages").getFullList({
    filter: pb.filter("page_group = {:pageGroup} && is_published = true", { pageGroup }),
    sort: "display_order",
  });
}

export async function getActiveTeam() {
  const records = await pb.collection("members").getFullList({
    filter: 'status = "active"',
    sort: "display_order,name",
  });

  const grouped = {};
  for (const member of records) {
    const key = member.subsystem || "Other";
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(member);
  }
  return grouped;
}

export async function getAlumni() {
  const records = await pb.collection("members").getFullList({
    filter: 'status = "alumni"',
    sort: "-batch_year,display_order,name",
  });

  const byBatch = {};
  for (const member of records) {
    const key = String(member.batch_year);
    if (!byBatch[key]) byBatch[key] = [];
    byBatch[key].push(member);
  }
  return byBatch;
}

export async function getAnnouncements() {
  const nowIso = new Date().toISOString();
  return pb.collection("announcements").getFullList({
    filter: pb.filter(
      'is_published = true && (expires_at = "" || expires_at >= {:nowIso})',
      { nowIso }
    ),
    sort: "-is_pinned,-published_at",
  });
}

export async function getSponsors() {
  const all = await pb.collection("sponsors").getFullList({
    filter: "is_published = true",
    sort: "display_order,-season_year,name",
  });
  return {
    current: all.filter((s) => s.tier === "current"),
    previous: all.filter((s) => s.tier === "previous"),
  };
}

export async function getEndeavours() {
  return pb.collection("endeavours").getFullList({
    filter: "is_published = true",
    sort: "-season_year,display_order",
  });
}

export async function getEndeavourByYear(seasonYear) {
  return pb.collection("endeavours").getFirstListItem(
    pb.filter("season_year = {:seasonYear} && is_published = true", {
      seasonYear: Number(seasonYear),
    })
  );
}

export async function getCurrentBrochure() {
  const list = await pb.collection("documents").getList(1, 1, {
    filter: 'doc_type = "brochure" && is_published = true',
    sort: "-is_current,-season_year,-created",
  });
  return list.items[0] || null;
}

export async function getDocuments(docType = "") {
  const filter = docType
    ? pb.filter("doc_type = {:docType} && is_published = true", { docType })
    : "is_published = true";
  return pb.collection("documents").getFullList({
    filter,
    sort: "-is_current,-season_year,-created",
  });
}

export async function getGalleryItems(category = "") {
  const filter = category
    ? pb.filter("category = {:category} && is_published = true", { category })
    : "is_published = true";
  return pb.collection("gallery_items").getFullList({
    filter,
    sort: "display_order,-created",
  });
}

export async function submitContact({ name, email, message }) {
  return pb.collection("contact_submissions").create({
    name,
    email,
    message,
    is_read: false,
  });
}

// ---------------------------------------------------------------------------
// CMS Admin APIs (used by /cms route)
// ---------------------------------------------------------------------------

export async function cmsLogin(email, password) {
  try {
    return await pb.collection("_superusers").authWithPassword(email, password);
  } catch (err) {
    if (pb.admins?.authWithPassword) {
      return pb.admins.authWithPassword(email, password);
    }
    throw err;
  }
}

export function cmsLogout() {
  pb.authStore.clear();
}

export function isCmsAuthenticated() {
  return pb.authStore.isValid;
}

/**
 * Bulk-create members for yearly recruitment influxes.
 * Each item: { name, role, subsystem, batch_year, status?, linkedin?, github?, email?, bio?, display_order? }
 */
export async function bulkCreateMembers(rows) {
  const created = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const record = await pb.collection("members").create({
      status: "active",
      display_order: row.display_order ?? i + 1,
      ...row,
    });
    created.push(record);
  }
  return created;
}

/**
 * Promote an entire graduating batch from active -> alumni in one operation.
 */
export async function promoteBatchToAlumni(batchYear) {
  const members = await pb.collection("members").getFullList({
    filter: pb.filter('status = "active" && batch_year = {:batchYear}', {
      batchYear: Number(batchYear),
    }),
  });

  const updated = [];
  for (const m of members) {
    const res = await pb.collection("members").update(m.id, { status: "alumni" });
    updated.push(res);
  }
  return updated;
}

export async function cmsUpsert(collection, id, data) {
  if (id) {
    return pb.collection(collection).update(id, data);
  }
  return pb.collection(collection).create(data);
}

export async function cmsDelete(collection, id) {
  return pb.collection(collection).delete(id);
}

