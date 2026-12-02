import { useParams, useSearchParams } from 'react-router-dom'
import Navigator from '../hooks/navigator'
import { useContext, useEffect, useState } from 'react';
import context from '../../contextApi'

const Path = () => {
    const { path = '' } = useParams()
    const [params] = useSearchParams()
    const values = useContext(context)
    const [topics, setTopics] = useState([])

    const title = path
        .split('-')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ') || 'Learning Path'

    function saveTopics(StoreTopics: string[]) {
        if (StoreTopics.length === 0) return
        localStorage.setItem('topics', JSON.stringify(StoreTopics))
    }

    function getTopics() {
        setTopics(() => JSON.parse(localStorage.getItem('topics')!))
    }

    useEffect(() => {
        const storeIt = values?.values
        saveTopics(storeIt!)
        getTopics()
    }, [values])


    return (
        <main className="flex h-dvh flex-col justify-around bg-slate-950 p-5 text-slate-100">
                <div className="h-1/20">
                    <Navigator path="/dashboard">
                        <button className="flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-1 text-slate-300 transition hover:border-slate-500 hover:bg-slate-800 active:border-slate-400"
                            type="button">
                            <span>←</span>
                            Back to paths
                        </button>
                    </Navigator>
                </div>
                
                <header className="h-7/20 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-2 px-4 shadow-2xl shadow-black/30">
                    <div className='h-2/5 flex flex-col justify-center gap-1.5 border-b border-[rgba(151,143,143,0.25)]'>
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-300 ">
                            Your learning path
                        </p>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                                {title}
                            </h1>
                            <p className="text-sm text-slate-400 sm:text-base">
                                A clear sequence of topics to help you build your knowledge one step at a time.
                            </p>
                        </div>
                    </div>

                    <div className="flex h-1/4 items-center">
                        <div className="flex gap-3 rounded-xl border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-lg text-violet-200">
                            <span className="flex justify-center items-center">
                                ✦
                            </span>
                            <div>
                                <p className="text-sm font-semibold text-white">
                                    {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-400">Self-paced</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t h-7/20 border-white/10 flex items-center">
                    <div className='w-full'>
                        <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="text-slate-300">Your progress</span>
                            <span className="text-slate-400">
                                0/{topics.length}
                            </span>
                        </div>
                        <div
                            className="h-1 overflow-hidden rounded-full bg-white/10"
                            role="progressbar"
                            aria-label="Learning path progress"
                            aria-valuemin={0}
                            aria-valuemax={100}
                        >

                            <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-[width] duration-500"
                                style={{ width: '80%' }}
                            />
                        </div>
                        <p className="mt-1 text-right text-xs font-medium text-violet-200">
                            80% complete
                        </p>
                        </div>
                    </div>
                </header>

                <section className="h-5/10 " aria-labelledby="curriculum-heading">
                    <div className="mb-2 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                                Curriculum
                            </p>
                            <h2 id="curriculum-heading" className="mt-1 text-xl font-semibold text-white">
                                Learning checkpoints
                            </h2>
                        </div>
                        <p className="text-sm text-slate-500">Work through each topic at your own space</p>
                    </div>

                    {topics.length! > 0 ? (
                        <ol className="space-y-2 h-8/10 overflow-y-auto w-full no-scrollbar">
                            {topics?.map((topic, index) => {
                                return (
                                    <li key={`${topic}-${index}`}>
                                        <div className="mx-auto flex w-19/20 items-center justify-around overflow-auto rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-sm transition-colors hover:border-slate-700 hover:bg-slate-900">
                                            <div className="info">
                                                <div>{topic}</div>
                                                <div>skeleton and body of web application</div>
                                            </div>
                                            <button className="h-fit rounded-lg border border-slate-700 bg-slate-800 px-3 py-1 text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-violet-200 active:bg-violet-500/30">Begin</button>
                                        </div>
                                    </li>
                                )
                            })}
                        </ol>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-6 py-12 text-center">
                            <p className="text-lg font-semibold text-white">No topics in this path yet</p>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
                                Head back to the dashboard and choose a learning path with topics to get started.
                            </p>
                            <Navigator path="/dashboard">
                                <button
                                    type="button"
                                    className="mt-5 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400"
                                >
                                    Browse learning paths
                                </button>
                            </Navigator>
                        </div>
                    )}
                </section>
        </main>
    )
}

export default Path
