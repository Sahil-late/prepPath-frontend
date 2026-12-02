import { useEffect, useState } from 'react'
import Roadmaps from '../components/roadmaps'
import fetchData from '../util/fetchData'
import { useNavigate } from 'react-router-dom'
import showAlertBasedOnStatus from '../util/routeIdentifier.ts'
import AuthData from '../hooks/checkAuth.tsx'
import LogoutAuth from '../util/logout.ts'
const Dashboard = () => {
    const Auth = AuthData()
    const navigate = useNavigate()
    const [settingsBtn, setSettingsBtn] = useState(false)

    useEffect(() => {
        if (!settingsBtn) return
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSettingsBtn(false)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [settingsBtn])

    const handleLogout = async () => {
        try {
            const res = await fetchData('logout',
                {
                    credentials: 'include',
                    method: 'GET'
                }
            )
            const { msg } = await res.json()
            const status = res.status
            showAlertBasedOnStatus({ status, msg, duration: 500 })
            const location = res.headers.get('Location')
            setTimeout(() => navigate(location!), 1500)
            if (Auth) {
                LogoutAuth()
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <>
            <div className="container h-dvh w-dvw overflow-hidden">
                <section className='settings-btn h-8 w-full border-b border-[rgba(216,214,214,0.4)] flex items-center px-2 relative'>
                    <button
                        type="button"
                        aria-expanded={settingsBtn}
                        aria-controls="settings-sidebar"
                        onClick={() => setSettingsBtn((prev) => !prev)}
                        className='absolute right-3  w-7 h-5'
                    >
                        <div className='menuIcon hover:invert-20'>
                            <div className="lines"></div>
                            <div className="lines"></div>
                            <div className="lines"></div>
                        </div>
                    </button>
                </section>

                <section className='overflow-auto h-[calc(100dvh-34px)] w-full p-2 no-scrollbar relative'>
                    <Roadmaps />
                </section>

                {settingsBtn && (
                    <div className="fixed inset-0 z-50">
                        <button
                            type="button"
                            aria-label="Close settings menu"
                            onClick={() => setSettingsBtn(false)}
                            className="absolute inset-0 h-full w-full bg-black/60 backdrop-blur-sm"
                        />
                        <aside
                            id="settings-sidebar"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="settings-sidebar-title"
                            className="absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col border-l border-slate-700 bg-slate-950 p-6 text-slate-100 shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                                        PrepPath
                                    </p>
                                    <h2 id="settings-sidebar-title" className="mt-1 text-xl font-bold">
                                        Settings
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    aria-label="Close settings menu"
                                    onClick={() => setSettingsBtn(false)}
                                    className="flex h-9 w-9 items-center justify-center rounded-full text-xl text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                >
                                    ×
                                </button>
                            </div>

                            <div className="mt-6">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Account
                                </p>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="mt-3 flex w-full items-center gap-3 rounded-xl border border-red-900/60 bg-red-950/30 px-4 py-3 text-left font-medium text-red-300 transition hover:border-red-700 hover:bg-red-950/70 focus:outline-none focus:ring-2 focus:ring-red-400"
                                >
                                    <span aria-hidden="true">↪</span>
                                    <div className='flex justify-center items-center gap-1'>Log out <span className='font-extralight text-[10px] text-yellow-400/80'>( {'abc201@gmail.com'} )</span></div>
                                </button>
                            </div>
                        </aside>
                    </div>
                )}

            </div>
        </>
    )
}
//bg-green-500
export default Dashboard
