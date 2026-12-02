import { google, github } from '../provider/auth.ts'
import Navigator from '../hooks/navigator.tsx'
import { useState, useEffect } from 'react'
import showAlertBasedOnStatus from '../util/routeIdentifier.ts'
import ToastContainer from '../hooks/toastContainer.tsx'
import { useNavigate } from 'react-router-dom'
import FetchData from '../util/fetchData.ts'
import AuthData from '../hooks/checkAuth.tsx'
//import {} from ''


const login = () => {
  const redirect = useNavigate()
  const Auth = AuthData()

  const [credentials, setCredentials] = useState<{
    email: string, psw: string
  }>({
    email: '', psw: ''
  })

  const [showPassword, setshowPassord] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const login = async (e: React.FormEvent<HTMLFormElement>, provider = 'local') => {
    try {
      e.preventDefault()
      const { email, psw } = credentials
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/login`, {
        method: "POST",
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password: psw, provider })
      })
      const { msg } = await res.json()
      const status = res.status
      let location: string = res.headers.get('Location')!
      showAlertBasedOnStatus({ status, msg })
      redirect(location)
    } catch (error) {
      console.error(error)
    }
  }

  async function authLogin(provider: string): Promise<void> {
    try {
      const options: Record<string, any> = {
        google, github
      }
      await options[provider]()

    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    let id: any
    async function me() {
      try {
        let res = await FetchData('auth/me', {
          credentials: 'include',
          method: 'GET'
        })
        const { msg } = await res.json()
        const status = res.status
        let location: string = res.headers.get('Location')!
        showAlertBasedOnStatus({ status, msg, duration: 1000 })
        if (res.ok) {
          setTimeout(() => redirect(location)
            , 1500)
          return
        }
      } catch (error: unknown) {
        if (error instanceof Error) showAlertBasedOnStatus({ status: 500, msg: error.message, duration: 1000 })
        console.error(error)
      }
    }
    me()

    if (!Auth) return
    const email = Auth.user
    const provider = Auth.providerId

    const socialLogin = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/socialLogin`, {
          method: "POST",
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, provider })
        })
        const { msg } = await res.json()
        const status = res.status
        let location: string = res.headers.get('Location')!
        showAlertBasedOnStatus({ status, msg, duration: 1000 })
        redirect(location)
      } catch (error) {
        console.error(error)
      }
    }
    socialLogin()
    return () => clearTimeout(id)
  }, [Auth])



  return (
    <main className='flex min-h-screen items-center justify-center bg-[#03060b] px-4 py-10 text-slate-100 sm:px-6'>
      <section className='w-full max-w-md rounded-2xl border border-white/10 bg-[#0b0f15] p-6 shadow-2xl shadow-black/40 sm:p-9'>
        <div className='mb-8 text-center'>
          <div className='mx-auto mb-4 grid h-8 w-8 place-items-center rounded-2xl bg-[linear-gradient(rgb(50,0,255)_0%,rgb(150,0,255))] text-xl font-black text-[#030205] shadow-lg shadow-violet-500/20'>
            P
          </div>
          <p className='mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-violet-300'>
            Welcome back
          </p>
          <h1 className='text-2xl font-semibold tracking-tight text-white'>
            Sign in to PrepPath
          </h1>
        </div>

        <form className='flex flex-col gap-3' onSubmit={login}>
          <label className='flex flex-col gap-2 text-sm font-medium text-slate-200'>
            <span>Email address</span>
            <input
              onChange={(e) => handleChange(e)}
              type='email'
              name='email'
              placeholder='name@email.com'
              autoComplete='email'
              required
              className='w-full rounded-xl border border-white/10 bg-[#10151d] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-slate-200'>
            <span>Password</span>
            <div className="pass w-full relative ">
              <input
                onChange={(e) => handleChange(e)}
                type={`${!showPassword ? 'password' : 'text'}`}
                name='psw'
                placeholder='Enter your password'
                autoComplete='current-password'
                required
                className='w-full rounded-xl border border-white/10 bg-[#10151d] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15 pr-15'
              />
              <div onClick={() => setshowPassord((prev) => !prev)} className='absolute right-3 top-3 text-blue-200'>
                {!showPassword ? 'show' : 'hide'}
              </div>
            </div>
          </label>

          <label className='flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-400'>
            <input
              type='checkbox'
              className='h-4 w-4 rounded border-white/20 accent-violet-500'
            />
            <span>Remember me</span>
          </label>

          <button
            type='submit'
            className='mt-1 w-full rounded-xl bg-[linear-gradient(rgb(50,0,255)_0%,rgb(150,0,255))] px-4 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
          >
            Sign in
          </button>
        </form>

        <div className='my-6 flex items-center gap-4 text-xs text-slate-500'>
          <span className='h-px flex-1 bg-white/10' />
          <span>OR CONTINUE WITH</span>
          <span className='h-px flex-1 bg-white/10' />
        </div>

        <div className='grid grid-cols-2 gap-3'>
          <button
            type='button'
            onClick={() => authLogin('google')}
            className='flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#10151d] px-3 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
          >
            <svg viewBox='0 0 24 24' aria-hidden='true' className='h-4 w-4'>
              <path fill='#4285F4' d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z' />
              <path fill='#34A853' d='M12 23c2.97 0 5.46-.99 7.28-2.65l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z' />
              <path fill='#FBBC05' d='M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.15a11 11 0 0 0 0 9.9l3.69-2.84Z' />
              <path fill='#EA4335' d='M12 5.36c1.62 0 3.07.56 4.21 1.64l3.16-3.16C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.85 6.05l3.69 2.84C6.71 7.29 9.14 5.36 12 5.36Z' />
            </svg>
            <span>Google</span>
          </button>
          <button
            type='button'
            onClick={() => authLogin('github')}
            className='flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#10151d] px-3 text-sm font-medium text-slate-200 transition hover:border-violet-400/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
          >
            <svg viewBox='0 0 24 24' aria-hidden='true' className='h-4 w-4 fill-current'>
              <path d='M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z' />
            </svg>
            <span>GitHub</span>
          </button>
        </div>

        <p className='mt-7 text-center text-sm text-slate-400'>
          New here?{' '}
          <Navigator path='/signup'>
            <span className='font-semibold text-violet-300 transition hover:text-violet-200'>
              Create an account
            </span>
          </Navigator>
        </p>
      </section>
      <ToastContainer />
    </main>
  )
}

export default login
