export default function Pagination({ page, totalPages, onPrev, onNext }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-10 mb-6 animate-fade-in">
      <button
        onClick={onPrev}
        disabled={page <= 1}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                   bg-white/5 border border-white/10 text-slate-300
                   hover:bg-white/10 hover:text-white
                   disabled:opacity-30 disabled:cursor-not-allowed
                   transition-all cursor-pointer"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Previous
      </button>

      <span className="info-badge text-sm">
        Page <span className="text-violet-400 font-bold">{page}</span> of <span className="font-semibold">{totalPages.toLocaleString()}</span>
      </span>

      <button
        onClick={onNext}
        disabled={page >= totalPages}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                   bg-white/5 border border-white/10 text-slate-300
                   hover:bg-white/10 hover:text-white
                   disabled:opacity-30 disabled:cursor-not-allowed
                   transition-all cursor-pointer"
      >
        Next
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
