# ARES Labs NITK — PocketBase Backend & CMS

Self-hosted PocketBase backend and CMS schema for the **ARES Labs NITK** website (migrated from `crnweb` / CSD Robocon NITK).

## Collections Overview

| Collection | Purpose |
|---|---|
| `site_settings` | Org branding (`ARES Labs NITK`), hero video, logo, social links, endowment details, recruitment config |
| `pages` | CMS-managed content blocks for Home, About, Vision, Aim, Sponsor, Brochure, Previous Endeavours |
| `members` | Unified active team & alumni (`status`: `active` \| `alumni`, `batch_year`, `subsystem`) |
| `announcements` | Pinned/published/expiring announcements with optional attachments |
| `sponsors` | `current` ARES sponsors alongside `previous` CRN/Robocon sponsors (Hi-Q, Solidworks, Ansys, Altium, etc.) |
| `endeavours` | **Our Previous Endeavours** — Robocon seasons (2022–2026), bots built, achievements, season report PDFs |
| `documents` | Official PDFs (`brochure`, `season_report`, `endowment_form`) — supports 1-click brochure replacement |
| `gallery_items` | CMS-managed photo gallery |
| `contact_submissions` | Self-hosted Contact Us form submissions |

> **Note:** The legacy `/supporters` page (`alumni_data.js`) has been intentionally removed.

## Quick Setup (Local or Container)

1. Download PocketBase (v0.23+) and start it:
   ```bash
   ./pocketbase serve --http=127.0.0.1:8090
   ```
2. Create your superuser account at `http://127.0.0.1:8090/_/` (or via `./pocketbase superuser upsert <email> <password>`).
3. Configure environment & install dependencies:
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your PB_ADMIN_EMAIL and PB_ADMIN_PASSWORD
   npm install
   ```
4. Create collections and seed all data from `crnweb`:
   ```bash
   npm run bootstrap
   ```

## Frontend & CMS Integration

- Drop `backend/sdk/pb.js` into the Vite React app as `src/lib/pb.js`.
- PocketBase Admin UI is available at `/_/` (proxied by `deploy/nginx.conf`), and `pb.js` also provides `cmsLogin`, `bulkCreateMembers`, `promoteBatchToAlumni`, `cmsUpsert`, and `cmsDelete` for the `/cms` admin route.

