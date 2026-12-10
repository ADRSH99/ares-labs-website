// Fallback data used when PocketBase is not yet running locally.
// Once PocketBase is seeded, live data from pb.js overrides these automatically.

export const FALLBACK_SETTINGS = {
  org_name: "ARES LABS",
  short_name: "ARES",
  tagline: "Artificial Intelligence, Robotics & Electronic Systems Labs — NITK",
  contact_email: "ares@nitk.edu.in",
  instagram_url: "https://www.instagram.com/csdroboconnitk/",
  linkedin_url: "https://www.linkedin.com/company/csd-robocon-nitk/",
  github_url: "https://github.com/csd-robocon-nitk",
  endowment_account_name: "NITK/KREC Endowment Fund",
  endowment_account_number: "37481178720",
  endowment_branch: "SBI, NITK Campus Branch, Surathkal, Mangalore - 575 025",
  endowment_ifsc: "SBIN0002273",
  endowment_tax_note: "ALL PAYMENTS ARE SUBJECT TO 80G 100% TAX DEDUCTION",
  recruitment_active: false,
  recruitment_batch_title: "HELLO BATCH OF 2030",
  recruitment_subtitle: "We Are Recruiting!",
  recruitment_deadline_text: "Registrations opening soon",
  recruitment_links: [],
};

export const FALLBACK_ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "Welcome to ARES Labs NITK",
    summary: "CSD Robocon NITK has evolved into Artificial Intelligence, Robotics & Electronic Systems Labs NITK.",
    published_at: "2026-12-01",
    is_pinned: true,
  },
];

export const FALLBACK_ENDEAVOURS = [
  {
    id: "end-2026",
    season_year: 2026,
    title: "ABU Robocon 2026",
    theme: "Kung Fu Quest",
    host_location: "Hong Kong",
    summary: "Season 2026 engineering cycle under CSD Robocon NITK with PCB and CAD/FEA industry partnerships.",
    details: "<p>Developed autonomous and manual competition robots for ABU Robocon 2026, supported by Hi-Q (PCB Partner) and SolidWorks, Ansys, and Altium (Design Partners).</p>",
    achievements: ["Completed full mechanical & EC&P subsystem integration for Season 2026"],
  },
  {
    id: "end-2025",
    season_year: 2025,
    title: "ABU Robocon 2025",
    theme: "Robot Basketball",
    host_location: "Ulaanbaatar, Mongolia",
    summary: "Designed precision shooting and passing robots for the 2025 ABU Robocon Robot Basketball challenge.",
    details: "<p>Engineered high-speed drivetrains, vision-assisted targeting, and pneumatic actuation systems.</p>",
    achievements: ["National-level participation at DD Robocon 2025"],
  },
  {
    id: "end-2024",
    season_year: 2024,
    title: "ABU Robocon 2024",
    theme: "Harvest Day",
    host_location: "Quang Ninh, Vietnam",
    summary: "Built dual autonomous & manual bots for rice-planting and ball-harvesting tasks.",
    details: "<p>Comprehensive season covering ideation, arena building, prototyping, and full bot manufacturing.</p>",
    achievements: ["Published comprehensive CRN 2024 Season Report"],
  },
  {
    id: "end-2023",
    season_year: 2023,
    title: "ABU Robocon 2023",
    theme: "Casting Flowers over Angkor Wat",
    host_location: "Phnom Penh, Cambodia",
    summary: "Engineered precision ring-throwing mechanisms and holonomic drivetrains for Nationals 2023.",
    details: "<p>Four-stage engineering cycle: Ideation, Arena Building, Prototyping, and Bot Manufacturing.</p>",
    achievements: ["Competed at Nationals 2023", "Published CRN 2023 Season Report"],
  },
  {
    id: "end-2022",
    season_year: 2022,
    title: "ABU Robocon 2022",
    theme: "Lagori",
    host_location: "New Delhi, India",
    summary: "Simulated competition robots on ROS during pandemic constraints, sharpening autonomous navigation skills.",
    details: "<p>Full ROS simulation pipeline for Lagori, honing control & simulation workflows.</p>",
    achievements: ["Full ROS simulation pipeline"],
  },
];

export const FALLBACK_SPONSORS = {
  current: [],
  previous: [
    { id: "sp-1", name: "Hi-Q", role_label: "PCB Partner", badge_style: "gold", season_year: 2026 },
    { id: "sp-2", name: "Solidworks", role_label: "Design Partner", badge_style: "silver", season_year: 2026 },
    { id: "sp-3", name: "Ansys", role_label: "Design Partner", badge_style: "silver", season_year: 2026 },
    { id: "sp-4", name: "Altium", role_label: "Design Partner", badge_style: "silver", season_year: 2026 },
    { id: "sp-5", name: "Signitive", role_label: "Previous Sponsor", badge_style: "standard", season_year: 2024 },
    { id: "sp-6", name: "Altair", role_label: "Previous Sponsor", badge_style: "standard", season_year: 2024 },
    { id: "sp-7", name: "Delhivery", role_label: "Logistics Partner", badge_style: "standard", season_year: 2024 },
    { id: "sp-8", name: "Janatics", role_label: "Pneumatics Partner", badge_style: "standard", season_year: 2024 },
  ],
};

export const FALLBACK_TEAM = {
  "Core Team": [
    { id: "t-1", name: "Ranjit Tanneru", role: "Captain", subsystem: "Core Team", batch_year: 2027, email: "ranjittanneru2005@gmail.com" },
    { id: "t-2", name: "Ashmit R Sambrani", role: "Vice Captain", subsystem: "Core Team", batch_year: 2027, email: "ashmitrsambrani.231ec109@nitk.edu.in" },
    { id: "t-3", name: "Nisha Shetty", role: "Vice Captain", subsystem: "Core Team", batch_year: 2027, email: "nishashetty.231ee237@nitk.edu.in" },
    { id: "t-4", name: "Adarsh Bellamane", role: "Web Lead", subsystem: "Core Team", batch_year: 2028, email: "adarsh.241it004@nitk.edu.in" },
  ],
};

export const FALLBACK_ALUMNI = {
  "2026": [
    { id: "a-1", name: "J Hariharan", role: "Captain", subsystem: "Core Team", batch_year: 2026 },
    { id: "a-2", name: "Afeef Bin Ahamed Ali", role: "Vice-Captain", subsystem: "Core Team", batch_year: 2026 },
  ],
  "2025": [
    { id: "a-3", name: "Jash Lapsiwala", role: "Captain", subsystem: "Core Team", batch_year: 2025 },
  ],
};

