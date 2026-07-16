import { useEffect, useMemo, useState } from 'react'
import { reports as allReports } from './data/reports'
import SearchBar from './components/SearchBar'
import SortDropdown from './components/SortDropdown'
import FilterPanel from './components/FilterPanel'
import ResultsList from './components/ResultsList'
import Pagination from './components/Pagination'
import { Moon, Sun, X, SlidersHorizontal } from 'lucide-react'

const REPORTS_PER_PAGE = 6
const sortActions = {
  newest: (items) => [...items].sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate)),
  oldest: (items) => [...items].sort((a, b) => new Date(a.publishedDate) - new Date(b.publishedDate)),
  alpha: (items) => [...items].sort((a, b) => a.title.localeCompare(b.title)),
}

function formatDateLabel(date) {
  return date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''
}

function buildActiveChips(filters) {
  const chips = []
  filters.industries.forEach((industry) => chips.push({ type: 'industry', label: industry }))
  filters.regions.forEach((region) => chips.push({ type: 'region', label: region }))
  if (filters.dateFrom) chips.push({ type: 'dateFrom', label: `From ${formatDateLabel(filters.dateFrom)}` })
  if (filters.dateTo) chips.push({ type: 'dateTo', label: `To ${formatDateLabel(filters.dateTo)}` })
  return chips
}

export default function App() {
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState('newest')
  const [filters, setFilters] = useState({ industries: [], regions: [], dateFrom: '', dateTo: '' })
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestions = useMemo(() => {
    if (!query.trim()) return []
    const lower = query.toLowerCase()
    return allReports
      .filter((report) => report.title.toLowerCase().includes(lower))
      .slice(0, 5)
  }, [query])

  useEffect(() => {
    if (!query.trim()) {
      setLoading(false)
      return
    }

    setLoading(true)
    const timeout = window.setTimeout(() => setLoading(false), 500)
    return () => window.clearTimeout(timeout)
  }, [query])

  const filteredReports = useMemo(() => {
    return allReports.filter((report) => {
      const searchMatch = query.trim() === '' || [report.title, report.summary, report.industry, report.region]
        .some((value) => value.toLowerCase().includes(query.toLowerCase()))
      const industryMatch = filters.industries.length === 0 || filters.industries.includes(report.industry)
      const regionMatch = filters.regions.length === 0 || filters.regions.includes(report.region)
      const fromMatch = !filters.dateFrom || new Date(report.publishedDate) >= new Date(filters.dateFrom)
      const toMatch = !filters.dateTo || new Date(report.publishedDate) <= new Date(filters.dateTo)
      return searchMatch && industryMatch && regionMatch && fromMatch && toMatch
    })
  }, [query, filters])

  const sortedReports = useMemo(() => sortActions[sortKey](filteredReports), [filteredReports, sortKey])
  const totalPages = Math.max(1, Math.ceil(sortedReports.length / REPORTS_PER_PAGE))
  const pagedReports = useMemo(() => sortedReports.slice((currentPage - 1) * REPORTS_PER_PAGE, currentPage * REPORTS_PER_PAGE), [sortedReports, currentPage])
  const activeChips = useMemo(() => buildActiveChips(filters), [filters])
  const showingCount = pagedReports.length

  const handleQueryChange = (value) => {
    setQuery(value)
    setCurrentPage(1)
    setShowSuggestions(true)
  }

  const handleSelectSuggestion = (value) => {
    setQuery(value)
    setCurrentPage(1)
    setShowSuggestions(false)
  }

  const handleSortChange = (value) => {
    setSortKey(value)
  }

  const handleToggleFilter = (filterName) => (value) => {
    setFilters((current) => {
      if (filterName === 'industry') {
        const exists = current.industries.includes(value)
        return {
          ...current,
          industries: exists ? current.industries.filter((item) => item !== value) : [...current.industries, value],
        }
      }
      if (filterName === 'region') {
        const exists = current.regions.includes(value)
        return {
          ...current,
          regions: exists ? current.regions.filter((item) => item !== value) : [...current.regions, value],
        }
      }
      return { ...current, [filterName]: value }
    })
    setCurrentPage(1)
  }

  const handleRemoveChip = (chip) => {
    if (chip.type === 'industry') {
      setFilters((current) => ({ ...current, industries: current.industries.filter((item) => item !== chip.label) }))
    } else if (chip.type === 'region') {
      setFilters((current) => ({ ...current, regions: current.regions.filter((item) => item !== chip.label) }))
    } else if (chip.type === 'dateFrom') {
      setFilters((current) => ({ ...current, dateFrom: '' }))
    } else if (chip.type === 'dateTo') {
      setFilters((current) => ({ ...current, dateTo: '' }))
    }
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setFilters({ industries: [], regions: [], dateFrom: '', dateTo: '' })
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const handleThemeToggle = () => {
    setDarkMode((current) => !current)
  }

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-card">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Market research search</p>
              <h1 className="max-w-2xl text-3xl font-semibold text-slate-900 sm:text-4xl">Find the latest B2B research reports across industries and regions.</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleThemeToggle}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 md:px-3 md:py-2"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {darkMode ? 'Light' : 'Dark'}
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 md:hidden"
                onClick={() => setDrawerOpen(true)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <SortDropdown sortKey={sortKey} onSortChange={handleSortChange} />
            </div>
          </div>

          <div className="mt-8">
            <SearchBar query={query} onQueryChange={handleQueryChange} suggestions={suggestions} onSelectSuggestion={handleSelectSuggestion} showSuggestions={showSuggestions} />
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="hidden lg:block"><FilterPanel filters={filters} onToggleFilter={handleToggleFilter} onClearFilters={handleClearFilters} open={true} onClose={() => {}} /></div>

          <main className="space-y-6">
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">Showing {showingCount} of {filteredReports.length} reports</p>
                  <div className="flex flex-wrap gap-2">
                    {activeChips.map((chip) => (
                      <button
                        key={`${chip.type}-${chip.label}`}
                        type="button"
                        onClick={() => handleRemoveChip(chip)}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
                      >
                        {chip.label}
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="self-start rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 md:self-auto"
                >
                  Clear all filters
                </button>
              </div>
            </div>

            <ResultsList reports={pagedReports} loading={loading} />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </main>
        </div>
      </div>
    </div>

      <div aria-hidden={!drawerOpen} className={`${drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'} fixed inset-0 z-20 bg-slate-950/40 transition-opacity md:hidden`} onClick={() => setDrawerOpen(false)} />
      <div className={`${drawerOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-30 w-full max-w-sm overflow-auto border-r border-slate-200 bg-slate-50 px-5 py-6 shadow-2xl shadow-slate-900/10 transition-transform duration-300 md:hidden`}>
        <FilterPanel filters={filters} onToggleFilter={handleToggleFilter} onClearFilters={handleClearFilters} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </div>
    </div>
  )
}
