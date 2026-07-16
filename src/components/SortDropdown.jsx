export default function SortDropdown({ sortKey, onSortChange }) {
  return (
    <div className="w-full max-w-xs">
      <label htmlFor="sort" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Sort by
      </label>
      <select
        id="sort"
        value={sortKey}
        onChange={(e) => onSortChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm shadow-slate-100 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="alpha">Title A–Z</option>
      </select>
    </div>
  )
}
