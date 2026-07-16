import { useMemo } from 'react'
import { Search } from 'lucide-react'

export default function SearchBar({ query, onQueryChange, suggestions, onSelectSuggestion, showSuggestions }) {
  const hasSuggestions = showSuggestions && suggestions.length > 0

  return (
    <div className="relative w-full max-w-xl">
      <label htmlFor="search" className="sr-only">Search reports</label>
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm shadow-slate-100 transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20 dark:border-slate-700 dark:bg-slate-900 dark:shadow-none">
        <Search className="h-5 w-5 text-slate-400 dark:text-slate-400" />
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search reports, industries, regions..."
          className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
          aria-autocomplete="list"
          aria-controls="search-suggestions"
          aria-expanded={hasSuggestions}
        />
      </div>

      {hasSuggestions && (
        <div className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm shadow-lg shadow-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none">
          <ul id="search-suggestions" role="listbox">
            {suggestions.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="w-full px-4 py-3 text-left text-slate-700 transition hover:bg-slate-50 focus:bg-slate-50"
                  onClick={() => onSelectSuggestion(item.title)}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
