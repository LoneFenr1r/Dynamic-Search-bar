export default function ReportCard({ report, loading }) {
  if (loading) {
    return (
      <div className="animate-pulse rounded-[28px] border border-slate-200 bg-white p-6 shadow-card dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-4 h-5 w-3/4 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="mb-6 h-4 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="space-y-3">
          <div className="h-3 w-1/2 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="h-3 w-2/3 rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
      </div>
    )
  }

  return (
    <article className="group rounded-[28px] border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)] dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{report.industry}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{report.region}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{new Date(report.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
      <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">{report.title}</h3>
      <p className="mb-6 text-sm leading-6 text-slate-600 dark:text-slate-300">{report.summary}</p>
      <div className="flex flex-wrap gap-2">
        {report.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}
