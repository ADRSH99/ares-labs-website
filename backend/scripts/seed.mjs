import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { getAdminClient, resolveCrnwebDir } from "./env.mjs";

/**
 * Helper to attach a local file to a FormData payload for PocketBase file fields.
 */
function attachFile(formData, fieldName, filePath) {
  if (!filePath || !fs.existsSync(filePath)) return false;
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const mimeMap = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".pdf": "application/pdf",
    ".mp4": "video/mp4",
  };
  const type = mimeMap[ext] || "application/octet-stream";
  const blob = new Blob([buffer], { type });
  formData.append(fieldName, blob, path.basename(filePath));
  return true;
}

/**
 * Infer NITK graduation batch year from email (e.g. `.231ec109@nitk.edu.in` -> 2027),
 * falling back to `fallbackYear`.
 */
function inferBatchYear(email, fallbackYear = 2027) {
  if (!email) return fallbackYear;
  const match = email.match(/\.(\d{2})1[a-z]{2}\d+@nitk\.edu\.in/i);
  if (match) {
    const admissionYear = 2000 + parseInt(match[1], 10);
    return admissionYear + 4;
  }
  return fallbackYear;
}

function inferSubsystemFromRole(role = "") {
  const r = role.toLowerCase();
  if (r.includes("captain") || r.includes("core") || r.includes("treasurer") || r.includes("lead") || r.includes("head")) {
    return "Core Team";
  }
  if (r.includes("ec&p") || r.includes("electronics") || r.includes("programming")) {
    return "EC&P Team";
  }
  if (r.includes("mech")) {
    return "Mechanical Team";
  }
  if (r.includes("support") || r.includes("media") || r.includes("marketing") || r.includes("web")) {
    return "Support Team";
  }
  if (r.includes("advisor") || r.includes("faculty")) {
    return "Faculty Advisors";
  }
  return "Other";
}

async function seedSiteSettings(pb, crnDir) {
  const existing = await pb.collection("site_settings").getFullList();
  if (existing.length > 0) {
    console.log("[skip] site_settings already seeded");
    return;
  }

  const fd = new FormData();
  fd.append("org_name", "ARES Labs NITK");
  fd.append("short_name", "ARES");
  fd.append("tagline", "Autonomous Robotics & Engineering Systems — NITK Surathkal");
  fd.append("contact_email", "ares@nitk.edu.in");
  fd.append("instagram_url", "https://www.instagram.com/csdroboconnitk/");
  fd.append("linkedin_url", "https://www.linkedin.com/company/csd-robocon-nitk/");
  fd.append("github_url", "https://github.com/csd-robocon-nitk");
  fd.append("competition_name", "ABU Robocon");
  fd.append("competition_url", "https://aburobocon2025.mnb.mn/en");
  fd.append("endowment_account_name", "NITK/KREC Endowment Fund");
  fd.append("endowment_account_number", "37481178720");
  fd.append("endowment_branch", "SBI, NITK Campus Branch, Surathkal, Mangalore - 575 025");
  fd.append("endowment_ifsc", "SBIN0002273");
  fd.append("endowment_tax_note", "ALL PAYMENTS ARE SUBJECT TO 80G 100% TAX DEDUCTION");
  fd.append("donate_url", "https://areslabs.nitk.edu.in/donate");
  fd.append("recruitment_active", "false");
  fd.append("recruitment_batch_title", "HELLO BATCH OF 2030");
  fd.append("recruitment_subtitle", "We Are Recruiting!");
  fd.append("recruitment_deadline_text", "Registrations opening soon");
  fd.append(
    "recruitment_links",
    JSON.stringify([
      { label: "Join the WhatsApp Group", sublabel: "for quick updates and queries", url: "", icon: "whatsapp" },
      { label: "Electronics & Programming Subsystem", sublabel: "", url: "", icon: "circuit" },
      { label: "Mechanical Subsystem", sublabel: "", url: "", icon: "gears" },
    ])
  );

  attachFile(fd, "logo", path.join(crnDir, "public", "logo.png"));
  attachFile(fd, "hero_video", path.join(crnDir, "src", "videos", "robocon.mp4"));

  await pb.collection("site_settings").create(fd);
  console.log("[seed] site_settings created");
}

async function seedPages(pb) {
  const existing = await pb.collection("pages").getFullList();
  const existingSlugs = new Set(existing.map((p) => p.slug));

  const pages = [
    {
      slug: "home-hero",
      page_group: "home",
      eyebrow: "NITK SURATHKAL",
      title: "ARES LABS NITK",
      subtitle: "Autonomous Robotics & Engineering Systems",
      body: "<p>Building high-precision, reliable, and intelligent robotic systems at NITK Surathkal.</p>",
      cta_label: "Explore Our Work",
      cta_url: "/endeavours",
      display_order: 1,
      is_published: true,
    },
    {
      slug: "home-about",
      page_group: "home",
      eyebrow: "COMPETITION & RESEARCH",
      title: "ABU ROBOCON & BEYOND",
      subtitle: "An Ultimate Robotics Contest for Undergrads",
      body: "<p>We build robots that aim at incredible precision, reliability and speed — industrial-grade performance engineered by undergraduates.</p>",
      cta_label: "Our Previous Endeavours",
      cta_url: "/endeavours",
      display_order: 2,
      is_published: true,
    },
    {
      slug: "about-story",
      page_group: "about",
      eyebrow: "OUR STORY",
      title: "From CSD Robocon NITK to ARES Labs NITK",
      subtitle: "Since 2017",
      body: "<p>Founded in 2017 as CSD Robocon NITK, our team has represented NITK Surathkal at ABU Robocon since 2018. Evolving into ARES Labs NITK, we continue pushing undergraduate robotics through autonomous systems, custom mechanisms, embedded electronics, and applied research.</p>",
      display_order: 1,
      is_published: true,
    },
    {
      slug: "about-vision",
      page_group: "vision",
      eyebrow: "OUR VISION",
      title: "Engineering Culture & Excellence",
      body: "<p>1. To create a culture that embodies a deep drive of learning and encourages creativity and excellence.</p><p>2. To consistently build innovative and intelligent machines capable of performing all their tasks in an efficient fashion.</p><p>3. To create machines with a strong underlying influence of ethics and develop practices of environmentally sustainable construction and creations.</p>",
      display_order: 2,
      is_published: true,
    },
    {
      slug: "about-aim",
      page_group: "aim",
      eyebrow: "OUR AIM",
      title: "Autonomous Robotics at Scale",
      body: "<p>As an interdisciplinary team of undergraduates at NITK Surathkal, ARES Labs aims to design competition-grade and research-driven robotic systems while mentoring the next generation of robotics engineers.</p>",
      display_order: 3,
      is_published: true,
    },
    {
      slug: "endeavours-intro",
      page_group: "endeavours",
      eyebrow: "LEGACY",
      title: "Our Previous Endeavours",
      subtitle: "ABU Robocon Seasons & Technical Milestones",
      body: "<p>Explore our past ABU Robocon seasons, robots engineered, technical reports, and competition milestones from our journey as CSD Robocon NITK.</p>",
      display_order: 1,
      is_published: true,
    },
    {
      slug: "sponsor-intro",
      page_group: "sponsor",
      eyebrow: "PARTNER WITH US",
      title: "Sponsor ARES Labs NITK",
      body: "<p>Support undergraduate robotics innovation at NITK Surathkal. Explore our current partners and the previous Robocon season sponsors who helped shape our journey.</p>",
      display_order: 1,
      is_published: true,
    },
    {
      slug: "brochure-intro",
      page_group: "brochure",
      eyebrow: "GET MORE INFO",
      title: "Official Brochure",
      body: "<p>View or download the official ARES Labs NITK brochure detailing our activities, engineering subsystems, and partnership opportunities.</p>",
      display_order: 1,
      is_published: true,
    },
  ];

  for (const page of pages) {
    if (existingSlugs.has(page.slug)) continue;
    await pb.collection("pages").create(page);
    console.log(`[seed] page "${page.slug}"`);
  }
}

async function seedMembers(pb, crnDir) {
  const existing = await pb.collection("members").getFullList();
  const existingKeys = new Set(existing.map((m) => `${m.name.toLowerCase()}|${m.status}|${m.batch_year}`));

  const teamDataMod = await import(pathToFileURL(path.join(crnDir, "src", "team_data.js")).href);
  const teamData = teamDataMod.default;
  const teamImgDir = path.join(crnDir, "public", "images", "team");

  let order = 1;
  for (const [subsystem, groups] of Object.entries(teamData)) {
    const flatMembers = groups.flat();
    for (const m of flatMembers) {
      const batchYear = inferBatchYear(m.email, 2027);
      const key = `${m.name.toLowerCase()}|active|${batchYear}`;
      if (existingKeys.has(key)) {
        order++;
        continue;
      }

      const fd = new FormData();
      fd.append("name", m.name);
      fd.append("role", m.designation || "Team Member");
      fd.append("subsystem", subsystem);
      fd.append("batch_year", String(batchYear));
      fd.append("status", "active");
      if (m.linkedin) fd.append("linkedin", m.linkedin);
      if (m.email) fd.append("email", m.email);
      fd.append("display_order", String(order++));

      if (m.photo) {
        attachFile(fd, "photo", path.join(teamImgDir, m.photo));
      }

      await pb.collection("members").create(fd);
      existingKeys.add(key);
      console.log(`[seed] active member "${m.name}" (${subsystem}, ${batchYear})`);
    }
  }

  // Seed Alumni Network (alumninetwork_data.js) -> status: "alumni"
  const alumniMod = await import(pathToFileURL(path.join(crnDir, "src", "alumninetwork_data.js")).href);
  const alumniData = alumniMod.default;

  for (const [batchKey, list] of Object.entries(alumniData)) {
    const yearMatch = batchKey.match(/\d{4}/);
    const batchYear = yearMatch ? parseInt(yearMatch[0], 10) : 2025;

    for (const m of list) {
      const key = `${m.name.toLowerCase()}|alumni|${batchYear}`;
      if (existingKeys.has(key)) {
        order++;
        continue;
      }

      const fd = new FormData();
      fd.append("name", m.name);
      fd.append("role", m.designation || "Alumni");
      fd.append("subsystem", inferSubsystemFromRole(m.designation));
      fd.append("batch_year", String(batchYear));
      fd.append("status", "alumni");
      if (m.linkedin) fd.append("linkedin", m.linkedin);
      if (m.email) fd.append("email", m.email);
      fd.append("display_order", String(order++));

      if (m.photo) {
        attachFile(fd, "photo", path.join(teamImgDir, m.photo));
      }

      await pb.collection("members").create(fd);
      existingKeys.add(key);
      console.log(`[seed] alumni "${m.name}" (Batch ${batchYear})`);
    }
  }
}

async function seedSponsors(pb, crnDir) {
  const existing = await pb.collection("sponsors").getFullList();
  const existingNames = new Set(existing.map((s) => s.name.toLowerCase()));
  const imgDir = path.join(crnDir, "src", "images");

  // All Season 2026 and earlier CRN sponsors become "previous" sponsors
  // so new ARES Labs sponsors can be added as "current" alongside them.
  const previousSponsors = [
    { name: "Hi-Q", role_label: "PCB Partner", badge_style: "gold", season_year: 2026, file: "hiq.png", order: 1 },
    { name: "Solidworks", role_label: "Design Partner", badge_style: "silver", season_year: 2026, file: "solidworks.png", order: 2 },
    { name: "Ansys", role_label: "Design Partner", badge_style: "silver", season_year: 2026, file: "ansys.svg", order: 3 },
    { name: "Altium", role_label: "Design Partner", badge_style: "silver", season_year: 2026, file: "altium.png", order: 4 },
    { name: "Signitive", role_label: "Previous Sponsor", badge_style: "standard", season_year: 2024, file: "signitive.png", order: 5 },
    { name: "Altair", role_label: "Previous Sponsor", badge_style: "standard", season_year: 2024, file: "altair.png", order: 6 },
    { name: "Delhivery", role_label: "Logistics Partner", badge_style: "standard", season_year: 2024, file: "delhivery.png", order: 7 },
    { name: "Janatics", role_label: "Pneumatics Partner", badge_style: "standard", season_year: 2024, file: "janatics.png", order: 8 },
  ];

  for (const sp of previousSponsors) {
    if (existingNames.has(sp.name.toLowerCase())) continue;

    const fd = new FormData();
    fd.append("name", sp.name);
    fd.append("tier", "previous");
    fd.append("role_label", sp.role_label);
    fd.append("badge_style", sp.badge_style);
    fd.append("season_year", String(sp.season_year));
    fd.append("display_order", String(sp.order));
    fd.append("is_published", "true");
    attachFile(fd, "logo", path.join(imgDir, sp.file));

    await pb.collection("sponsors").create(fd);
    console.log(`[seed] previous sponsor "${sp.name}" (${sp.season_year})`);
  }
}

async function seedEndeavours(pb, crnDir) {
  const existing = await pb.collection("endeavours").getFullList();
  const existingYears = new Set(existing.map((e) => e.season_year));
  const assetsDir = path.join(crnDir, "public", "assets");

  const seasons = [
    {
      season_year: 2026,
      title: "ABU Robocon 2026",
      theme: "Kung Fu Quest",
      host_location: "Hong Kong",
      summary: "Season 2026 engineering cycle under CSD Robocon NITK with PCB and CAD/FEA industry partnerships.",
      details: "<p>Developed autonomous and manual competition robots for ABU Robocon 2026, supported by Hi-Q (PCB Partner) and SolidWorks, Ansys, and Altium (Design Partners).</p>",
      achievements: ["Completed full mechanical & EC&P subsystem integration for Season 2026"],
      bots_built: [],
      display_order: 1,
      reportFile: null,
    },
    {
      season_year: 2025,
      title: "ABU Robocon 2025",
      theme: "Robot Basketball",
      host_location: "Ulaanbaatar, Mongolia",
      summary: "Designed precision shooting and passing robots for the 2025 ABU Robocon Robot Basketball challenge.",
      details: "<p>Engineered high-speed drivetrains, vision-assisted targeting, and pneumatic actuation systems for the 2025 ABU Robocon theme.</p>",
      achievements: ["National-level participation at DD Robocon 2025"],
      bots_built: [],
      display_order: 2,
      reportFile: null,
    },
    {
      season_year: 2024,
      title: "ABU Robocon 2024",
      theme: "Harvest Day",
      host_location: "Quang Ninh, Vietnam",
      summary: "Built dual autonomous & manual bots for rice-planting and ball-harvesting tasks.",
      details: "<p>Comprehensive season covering ideation, arena building, prototyping, and full bot manufacturing. See the attached 2024 Season Report for full technical documentation.</p>",
      achievements: ["Published comprehensive CRN 2024 Season Report"],
      bots_built: [],
      display_order: 3,
      reportFile: path.join(assetsDir, "2024", "CRN 2024 Season Report.pdf"),
    },
    {
      season_year: 2023,
      title: "ABU Robocon 2023",
      theme: "Casting Flowers over Angkor Wat",
      host_location: "Phnom Penh, Cambodia",
      summary: "Engineered precision ring-throwing mechanisms and holonomic drivetrains for Nationals 2023.",
      details: "<p>Four-stage engineering cycle: Ideation, Arena Building, Prototyping, and Bot Manufacturing culminating at Nationals 2023.</p>",
      achievements: ["Competed at Nationals 2023", "Published CRN 2023 Season Report"],
      bots_built: [],
      display_order: 4,
      reportFile: path.join(assetsDir, "CRN 2023 Season Report.pdf"),
    },
    {
      season_year: 2022,
      title: "ABU Robocon 2022",
      theme: "Lagori",
      host_location: "New Delhi, India",
      summary: "Simulated competition robots on ROS during pandemic constraints, sharpening autonomous navigation skills.",
      details: "<p>Despite pandemic disruptions, the team simulated the robots on ROS and honed control & simulation workflows for subsequent seasons.</p>",
      achievements: ["Full ROS simulation pipeline for Lagori"],
      bots_built: [],
      display_order: 5,
      reportFile: null,
    },
  ];

  for (const s of seasons) {
    if (existingYears.has(s.season_year)) continue;

    const fd = new FormData();
    fd.append("season_year", String(s.season_year));
    fd.append("title", s.title);
    fd.append("theme", s.theme);
    fd.append("host_location", s.host_location);
    fd.append("summary", s.summary);
    fd.append("details", s.details);
    fd.append("achievements", JSON.stringify(s.achievements));
    fd.append("bots_built", JSON.stringify(s.bots_built));
    fd.append("display_order", String(s.display_order));
    fd.append("is_published", "true");

    if (s.reportFile) {
      attachFile(fd, "season_report_pdf", s.reportFile);
    }

    await pb.collection("endeavours").create(fd);
    console.log(`[seed] endeavour season ${s.season_year}`);
  }
}

async function seedGallery(pb, crnDir) {
  const existing = await pb.collection("gallery_items").getFullList();
  if (existing.length > 0) {
    console.log(`[skip] gallery_items already has ${existing.length} items`);
    return;
  }

  const galleryDir = path.join(crnDir, "public", "images", "gallery", "new");
  if (!fs.existsSync(galleryDir)) return;

  const files = fs
    .readdirSync(galleryDir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .sort();

  let order = 1;
  for (const file of files) {
    const fd = new FormData();
    fd.append("title", `Gallery Photo ${order}`);
    fd.append("category", "competition");
    fd.append("display_order", String(order));
    fd.append("is_published", "true");
    attachFile(fd, "image", path.join(galleryDir, file));

    await pb.collection("gallery_items").create(fd);
    order++;
  }
  console.log(`[seed] ${files.length} gallery_items uploaded`);
}

async function seedDocuments(pb, crnDir) {
  const existing = await pb.collection("documents").getFullList();
  if (existing.length > 0) {
    console.log(`[skip] documents already has ${existing.length} items`);
    return;
  }

  const assetsDir = path.join(crnDir, "public", "assets");

  // Seed legacy endowment form for reference; new ARES brochure should be uploaded via /cms
  const endowmentPath = path.join(assetsDir, "CSD Robocon NITK Endowment Form.pdf");
  if (fs.existsSync(endowmentPath)) {
    const fd = new FormData();
    fd.append("title", "Endowment Form");
    fd.append("doc_type", "endowment_form");
    fd.append("description", "NITK Endowment Form (update in CMS if needed).");
    fd.append("is_current", "true");
    fd.append("is_published", "true");
    attachFile(fd, "file", endowmentPath);
    await pb.collection("documents").create(fd);
    console.log("[seed] document Endowment Form");
  }
}

async function seedAnnouncements(pb) {
  const existing = await pb.collection("announcements").getFullList();
  if (existing.length > 0) {
    console.log("[skip] announcements already seeded");
    return;
  }

  await pb.collection("announcements").create({
    title: "Welcome to ARES Labs NITK",
    summary: "CSD Robocon NITK has evolved into ARES Labs NITK.",
    body: "<p>We are excited to introduce ARES Labs NITK — our new identity, new website, and a dedicated CMS for announcements, team updates, and previous Robocon endeavours.</p>",
    published_at: new Date().toISOString(),
    is_pinned: true,
    is_published: true,
  });
  console.log("[seed] initial announcement created");
}

async function main() {
  const pb = await getAdminClient();
  const crnDir = resolveCrnwebDir();

  if (!fs.existsSync(crnDir)) {
    throw new Error(`crnweb directory not found at: ${crnDir}`);
  }

  console.log(`Seeding PocketBase from ${crnDir}...`);
  await seedSiteSettings(pb, crnDir);
  await seedPages(pb);
  await seedMembers(pb, crnDir);
  await seedSponsors(pb, crnDir);
  await seedEndeavours(pb, crnDir);
  await seedGallery(pb, crnDir);
  await seedDocuments(pb, crnDir);
  await seedAnnouncements(pb);
  console.log("Seed complete.");
}

main().catch((err) => {
  console.error("Seed failed:", err?.response || err);
  process.exit(1);
});

