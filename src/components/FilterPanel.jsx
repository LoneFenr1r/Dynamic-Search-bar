import { useMemo } from 'react'

const industries = ['SaaS', 'Healthcare', 'Finance', 'Energy', 'Retail']
const regions = ['Global', 'EMEA', 'North America', 'APAC']

function FilterSection({ title, options, selected, onToggle }) {
  return (
    <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = selected.includes(option)
          return (
            <button
              key={option}
              type="button"
              onClick={() => onToggle(option)}
              className={`rounded-full border px-3 py-2 text-sm transition ${
                isActive
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function FilterPanel({ filters, onToggleFilter, onClearFilters, open, onClose }) {
  return (
    <div className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-30 w-[calc(100%-2rem)] max-w-sm overflow-auto border-r border-slate-200 bg-slate-50 px-5 py-6 shadow-2xl shadow-slate-900/10 transition-transform duration-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 md:static md:translate-x-0 md:border-none md:bg-transparent md:px-0 md:py-0 md:shadow-none`}>
      <div className="md:sticky md:top-6 md:block">
        <div className="flex items-center justify-between md:mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Filters</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
          >
            Close
          </button>
        </div>

        <FilterSection title="Industry" options={industries} selected={filters.industries} onToggle={onToggleFilter('industry')} />
        <FilterSection title="Region" options={regions} selected={filters.regions} onToggle={onToggleFilter('region')} />

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Date range</h3>
          <div className="mt-3 space-y-4">
            <label className="block text-sm text-slate-600">
              From
              <input
                type="date"
                value={filters.dateFrom || ''}
                onChange={(e) => onToggleFilter('dateFrom')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <label className="block text-sm text-slate-600">
              To
              <input
                type="date"
                value={filters.dateTo || ''}
                onChange={(e) => onToggleFilter('dateTo')(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          onClick={onClearFilters}
        >
          Clear all filters
        </button>
      </div>
    </div>
  )
}
