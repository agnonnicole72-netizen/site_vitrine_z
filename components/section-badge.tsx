export default function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-6 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold uppercase tracking-wide text-gray-700 shadow-sm">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400" />
      {children}
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400" />
    </span>
  )
}