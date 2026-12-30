# AALOKA (အာလောက)

**AALOKA** is an educational platform helping Myanmar students discover university and scholarship opportunities in China (both scholarship-funded and self-funded pathways), along with application guidance, resources, admission notices, and an academic research community.

> **Open Access Policy**: All public educational information is accessible without registration. User accounts will be optional for personal tracking and academic networking.

---

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + custom design tokens (`#FFFFFF`, Royal Burgundy `#501525`, Gold `#D4AF37`, Jade Green `#175C4B`)
- **Typography**: `Noto Sans Myanmar` (`@fontsource/noto-sans-myanmar`)
- **Icons**: `lucide-react`
- **Languages**: Burmese (`my`, default), English (`en`), Simplified Chinese (`zh`) — university names stay in English for `my` and `en`.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Build & Typecheck
```bash
npm run typecheck
npm run build
```

---

## Key Routes
- `/` — Homepage (Bagan hero, 4-category Smart Search, Featured Cities & Universities, Funding Pathways, Scholarships, Admission Notices, Application Guidance, Application Resources, Research Community)
- `/search` — Interconnected Smart Search with 10 progressive filters, separate Exact Major Matches & Related Majors, available degree level badges, and filter preservation
- `/universities/[id]` — Individual university profile & program catalog (preserves and restores search filters via `fromSearch`)
- `/photo-credits` — Campus & city photograph attributions

---

## Backend Handoff Guide (Phase 2 Integration)

### 1. Verified vs Mock Data Boundaries
| File | Status | Notes |
|---|---|---|
| `data/hust-programs.ts`, `data/hust-graduate-programs.ts` | Verified (2027) | Official HUST 2027 international undergraduate & graduate catalogs |
| `data/whu-programs.ts` | Verified (2027) | Official WHU 2027 public notices (Youth of Excellence, Type B) |
| `data/wuhan-2027-programs.ts` | Verified (2027) | Official 2027 programs for ZUEL & Wuhan university profiles |
| `data/catalog.ts` (`programs` id 1–9) | **Mock / Sample** | Labeled `Sample data` in UI; replace with DB records |
| `data/content.ts` (`scholarshipItems`, `noticeItems`, `guideItems`) | **Mostly Mock** | WHU CSC links to verified 2027 notices; others are labeled sample previews |

### 2. Smart Search Query Parameters (`lib/search.ts`, `lib/catalog-links.ts`)
| Param | Values | Purpose |
|---|---|---|
| `q` | `string` | Keyword search across cities, universities, majors, degrees |
| `by` | `city` \| `university` \| `major` \| `degree` | Starting category |
| `city` | city slug | Filters universities & narrows `availableUniversityIds` |
| `university` | university slug | Filters by university |
| `major` | major slug | Exact major filter + triggers `relatedGroups` |
| `degree` | `bachelor` \| `master` \| `doctorate` | Degree level |
| `language` | `english` \| `chinese` | Teaching language |
| `years` | `2` \| `3` \| `4` \| `5` | Duration in years |
| `tuition` | max CNY/year | Maximum annual tuition |
| `intake` | `2027` \| `2026-fall` \| `2027-spring` | Intake period |
| `scholarship` | `"true"` | Scholarship available |
| `selfFunded` | `"true"` | Self-funded available |
| `lang` | `my` \| `en` \| `zh` | UI locale |

### 3. Recommended Backend Endpoints
- `GET /api/search` — replaces `searchCatalogDetailed()` in `lib/search.ts` (returns `exactGroups`, `relatedGroups`, `availableUniversityIds`, and `availableDegrees` per university & major)
- `GET /api/universities` & `GET /api/universities/:id` — replaces `data/catalog.ts` & `data/university-profiles.ts`
- `GET /api/scholarships` & `GET /api/notices` — replaces sample lists in `data/content.ts`
- Optional Auth & Tracking (`POST /api/auth/*`, `/api/bookmarks`, `/api/community`) — optional accounts only; public endpoints remain unauthenticated.

## Phase 2 · Public catalog integration

The search page and the JSON endpoints use the same search logic. The server chooses one catalog for each request.

- Keep `AALOKA_API_ORIGIN` unset to run the existing preview. The API labels this data `source: "preview"`, including any sample records.
- To test with FastAPI V2.1, start it separately. Use the actual local origin printed by the launcher in the frontend’s untracked `.env.local`. If the server chose port 8000, set `AALOKA_API_ORIGIN=http://127.0.0.1:8000`. Omit the path and any private viewer key. Restart Next.js. Use an HTTPS origin on a hosted preview. The origin excludes the `/api/v1` path.
- In backend mode the server reads public V2.1 lists for universities, programs, admissions, scholarships and notices. It loads department names from university details and asks `/api/v1/program-funding` for the permitted offers for each route. An empty published catalog stays empty. Upstream errors produce a localized unavailable message and a generic HTTP 503 on the API. Neither case switches to preview records. No admin endpoints, cookies or tokens are forwarded.

| Public GET | Response |
| --- | --- |
| `/api/search?city=wuhan&degree=master&language=english` | Exact and related groups, totals, available degrees and university IDs |
| `/api/universities` | University cards and counts |
| `/api/universities/hust` | School and programs by frontend slug |
| `/api/scholarships` | Scholarship summaries and source links where available |
| `/api/notices` | Notices with dates and sources where available |

The search API accepts the parameters in the handoff table. Omit unused filters. Unknown, invalid or repeated values return 400. Other routes take no query parameters. The routes are public and read-only.

### Pilot limits

The pilot covers existing frontend slugs. School identity requires an exact English name and, when provided, the matching city. Slugs, profile links, emblems and translations still come from the frontend. The backend supplies the published records. Program evidence must specify 2027–2028 and a supported degree and teaching language. Admissions must have confirmed Myanmar eligibility and be open or upcoming for the same cycle. The adapter checks offer IDs against the matching university, funding route and award. A direct offer must match its program. A university-wide offer must have rule evidence for the program. Excluded and conflicting matches stay out of the results. A tuition filter requires a consistent annual CNY fee across the program's offers. Mapping new universities, more intakes, accounts and community features remain separate work.

The adapter reads V2.1 pages of 100 rows with a per-list cap of 10,000 rows and an eight-second timeout. It requests up to four extra lookups at once. The V2.1 school detail response contains the first 100 departments. A missing department label is left blank. Move filtering and grouping into FastAPI before expanding to a larger catalog.

The home page, search, university profiles and JSON endpoints use this integration. The independent Phase 2 pages retain their existing frontend content. Draft records stay in the private review tool. Test the empty state and search filters in staging before enabling backend mode in production.

### Run locally

Use Node.js 22 or 24. From the repository root run the following commands in PowerShell or a terminal.

```sh
npm ci
npm run build
npm run typecheck
node --test tests/catalog.test.mjs
```

The test starts temporary loopback servers for preview and simulated V2 responses. To check against a running backend, run `npm run start` with the origin configured and compare `/search?city=wuhan&degree=master&language=english` with the corresponding API result. Test with a disposable database. Keep source workbooks, local databases and credentials outside this public repository.
