# Market Research Search

## Project overview
This is a single-page React app for a B2B market research platform search experience. It lets users search, filter, sort, and page through mock research reports using a polished UI, responsive layout, and smooth interactions. The assignment is implemented entirely in the frontend with hardcoded mock data for a clean UI/UX demonstration.

## Tech stack & why
- React: lightweight component-driven UI with hooks for local state and memoized filtering.
- Vite: fast dev startup and optimized build for a small frontend assignment.
- Tailwind CSS: utility-first styling for a professional layout without extra CSS complexity.
- lucide-react: small icon library for subtle visual affordances.
- Mock data only: this is a UI/UX exercise, so a backend is intentionally omitted to keep focus on interaction quality.

## Folder & file structure
- `package.json` — package dependencies and scripts.
- `vite.config.js` — Vite configuration for React.
- `tailwind.config.js` — Tailwind content paths and color extension.
- `postcss.config.js` — PostCSS setup for Tailwind.
- `index.html` — app entry HTML.
- `src/main.jsx` — React DOM mount point.
- `src/App.jsx` — main application state, filtering, sorting, pagination, and layout.
- `src/index.css` — global Tailwind imports and base styles.
- `src/data/reports.js` — hardcoded mock data for 15 research reports.
- `src/components/SearchBar.jsx` — search input with autocomplete suggestions.
- `src/components/SortDropdown.jsx` — sort option selector.
- `src/components/FilterPanel.jsx` — industry, region, and date filters.
- `src/components/ReportCard.jsx` — single report card UI and loading skeleton.
- `src/components/ResultsList.jsx` — grid layout for report cards and empty state.
- `src/components/Pagination.jsx` — page buttons with previous / next controls.

## Component breakdown
### `SearchBar`
- Renders: a search input with live autocomplete dropdown.
- Props: `query`, `onQueryChange`, `suggestions`, `onSelectSuggestion`.
- State owned: none.
- Parent communication: calls `onQueryChange` when the user types and `onSelectSuggestion` when a suggestion is clicked.

### `SortDropdown`
- Renders: a labeled select input for sorting.
- Props: `sortKey`, `onSortChange`.
- State owned: none.
- Parent communication: calls `onSortChange` when a sort option is chosen.

### `FilterPanel`
- Renders: filter groups for industry, region, and date range, plus a clear-all button.
- Props: `filters`, `onToggleFilter`, `onClearFilters`, `open`, `onClose`.
- State owned: none.
- Parent communication: toggles filter state by calling `onToggleFilter` and clears filters via `onClearFilters`.

### `ReportCard`
- Renders: report title, summary, tags, and metadata pills with a hover state.
- Props: `report`, `loading`.
- State owned: none.
- Parent communication: none beyond receiving props.

### `ResultsList`
- Renders: a responsive grid of `ReportCard` components or a polished empty state.
- Props: `reports`, `loading`.
- State owned: none.
- Parent communication: none beyond receiving filtered data and loading state.

### `Pagination`
- Renders: previous/next buttons and numbered page buttons.
- Props: `currentPage`, `totalPages`, `onPageChange`.
- State owned: none.
- Parent communication: calls `onPageChange` when the user selects a page.

## How the data flows
1. `src/data/reports.js` contains the report array used by the app.
2. `App.jsx` imports this data as `allReports` and keeps UI state in hooks.
3. When the user types or selects a suggestion, `query` updates via `handleQueryChange`.
4. Filters update through `handleToggleFilter`, and sorting updates through `handleSortChange`.
5. `filteredReports` is computed in `useMemo` by applying search text, industry, region, and date range filters.
6. `sortedReports` applies the selected sort order to the filtered results.
7. `pagedReports` slices the sorted list for the current page.
8. `App.jsx` passes `pagedReports`, `loading`, and callback props into child components, causing them to re-render with the updated visible cards.

## Where do I change X?
| Change request | File / function |
|---|---|
| Add a new filter (e.g. company size) | `src/components/FilterPanel.jsx` and `src/App.jsx` in `filters` state + `handleToggleFilter` + `filteredReports` logic |
| Add a new field to a report card | `src/components/ReportCard.jsx` and optionally `src/data/reports.js` add field to mock data |
| Change how many cards show per page | `src/App.jsx`, `REPORTS_PER_PAGE` constant |
| Change the sort options | `src/App.jsx`, `sortActions` and `SortDropdown.jsx` option list |
| Restyle the cards or change the accent color | `src/index.css`, `tailwind.config.js` color palette, and component classes in `src/components/*.jsx` |
| Add a new report to the data | `src/data/reports.js` |

## Key design decisions
- Removable filter chips: make active filters visible and easy to clear.
- Empty state: provides guidance instead of leaving the page blank.
- Loading skeletons: add polish and communicate that filtering is processing.
- Responsive sidebar drawer: preserves desktop sidebar layout while staying mobile-friendly.
- Neutral palette with a single accent: keeps the UI professional and easy to scan.

## How to run locally & deploy
1. Install dependencies:
   - `npm install`
2. Start the development server:
   - `npm run dev`
3. Build for production:
   - `npm run build`
4. Deploy to Vercel:
   - Connect the repository in Vercel.
   - Set the framework to `Vite` if required.
   - Use `npm run build` as the build command and `dist` as the output directory.

## Possible improvements / next steps
- Add URL-synced filters so users can share search states.
- Add saved search/bookmark support for repeat workflows.
- Connect to a real API and load reports dynamically.
- Add unit and integration tests for filter/search behavior.
- Add keyboard selection support for autocomplete suggestions.
