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
