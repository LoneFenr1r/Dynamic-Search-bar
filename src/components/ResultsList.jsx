import ReportCard from './ReportCard'

export default function ResultsList({ reports, loading }) {
  if (reports.length === 0 && !loading) {
    return (
      <div className="rounded-[32px] border border-dashed border-slate-200 bg-white/80 p-10 text-center shadow-sm shadow-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-none">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">No matching results</p>
        <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">No reports match your filters</h2>
        <p className="mx-auto max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
          Try broadening the date range, clearing a filter, or entering a different keyword.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {(loading ? Array.from({ length: 6 }) : reports).map((report, index) => (
        <ReportCard key={loading ? `skeleton-${index}` : report.id} report={report} loading={loading} />
      ))}
    </div>
  )
}
