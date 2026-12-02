export default () => (
    <article
        className="group w-[95%] rounded-2xl border border-slate-800 bg-slate-900 p-5  sm:p-6"
    >
        <div className="flex items-start gap-4">
            <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-2xl 
                    }`}
            >
                
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium
                            }`}
                    >
                        Beginner - Advanced
                    </span>
                </div>

                <h2 className="mt-2 text-lg font-bold text-slate-100 transition-colors group-hover:text-indigo-300 sm:text-xl">
                    title
                </h2>
            </div>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-6 text-slate-300">
            description
        </p>

        {/* Topics */}
        <div className="mt-4 flex flex-wrap gap-2">
            <div className="topic"></div>
            <div className="topic"></div>
            <div className="topic"></div>
            <div className="topic"></div>
            <div className="topic"></div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <span className="text-xs text-slate-400">
                Structured learning path
            </span>

                <button
                    type="button"
                    
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                    Explore
                    <span aria-hidden="true">→</span>
                </button>
        </div>
    </article>
)