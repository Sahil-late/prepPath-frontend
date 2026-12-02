import Navigator from '../hooks/navigator'
import { useContext } from 'react';
import context from '../../contextApi'
import Roadmap from '../hooks/roadmaps'


const colorStyles: Record<string, string> = {
    amber: "bg-amber-950/60 text-amber-300 border-amber-800",
    violet: "bg-violet-950/60 text-violet-300 border-violet-800",
    blue: "bg-blue-950/60 text-blue-300 border-blue-800",
    emerald: "bg-emerald-950/60 text-emerald-300 border-emerald-800",
    rose: "bg-rose-950/60 text-rose-300 border-rose-800",
    cyan: "bg-cyan-950/60 text-cyan-300 border-cyan-800",
    orange: "bg-orange-950/60 text-orange-300 border-orange-800",
};

export default function Roadmaps() {
    const topics = useContext(context)
    const {roadmaps} = Roadmap()
    console.log(roadmaps);
    
    return (
        <section className="roadmaps flex flex-col items-center gap-5 py-6">
            {roadmaps && roadmaps!.map((roadmap:{icon:string,title:string,topics:string[],description:string}, index:number) => (
                <article
                    key={index}
                    className="group w-[95%] rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-700 hover:shadow-lg sm:p-6"
                >
                    {/* Header */}
                    <div className="flex items-start gap-4">
                        <div
                            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-2xl ${colorStyles[roadmap.color]
                                }`}
                        >
                            {roadmap.icon}
                        </div>

                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                   <span
                                    className={`rounded-full border px-2.5 py-1 text-xs font-medium ${colorStyles[roadmap.color]
                                        }`}
                                >
                                    Beginner - Advanced
                                </span>
                            </div>

                            <h2 className="mt-2 text-lg font-bold text-slate-100 transition-colors group-hover:text-indigo-300 sm:text-xl">
                                {roadmap.title}
                            </h2>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-6 text-slate-300">
                        {roadmap.description}
                    </p>

                    {/* Topics */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {roadmap.topics && roadmap.topics.map((topic:string) => (
                            <span
                                key={topic}
                                className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300 ring-1 ring-inset ring-slate-700"
                            >
                              {topic}
                            </span>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
                        <span className="text-xs text-slate-400">
                            Structured learning path 
                        </span>
                        <Navigator path={`/dashboard/${roadmap.title.split(' ').join('-')}`}>

                        <button
                            type="button"
                            onClick={() => {
                                topics?.setValues(roadmap.topics)!
                            }}
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                        >
                            Explore
                            <span aria-hidden="true">→</span>
                        </button>
                        </Navigator>
                    </div>
                </article>
            ))}
        </section>
    );
}
