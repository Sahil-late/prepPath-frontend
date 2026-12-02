import Navigator from '../hooks/navigator'
import isStrongPassword from '../util/strongPassword'
import ToastContainer from '../hooks/toastContainer'
import { useState } from 'react'
import showAlert from '../util/showAlert'
import showAlertBasedOnStatus from '../util/routeIdentifier'


const signup = () => {
  const [credentials, setCredentials] = useState<{
    email: string, psw: string, cpsw: string
  }>({
    email: '', psw: '', cpsw: ''
  })
  const signUp = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault()
      const { email, psw, cpsw } = credentials
      if (psw !== cpsw) return alert('password not match')
      if (!isStrongPassword(psw)) {
        alert("Password must contain uppercase, lowercase, a number, and a special character, with at least 8 characters.");
        return;
      }
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/signUp`, {
        headers: {
          "content-type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({ email, password: psw, provider: 'local' })
      })

      const { msg } = await res.json()

      setCredentials(() => ({
        email: '', psw: '', cpsw: ''
      }))
      const status = res.status
      showAlertBasedOnStatus({status,msg})
    } catch (error) {
      console.error(error)
      showAlert({ msg: 'something went wrong', type: 'error' })
    }
  }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget
    console.log(credentials);
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }
  return (
    <main className='flex min-h-screen items-center justify-center bg-[#03060b] px-4 py-10 text-slate-100 sm:px-6'>
      <section className='w-full max-w-md rounded-2xl border border-white/10 bg-[#0b0f15] p-6 shadow-2xl shadow-black/40 sm:p-9'>
        <div className='mb-8 text-center'>
          <div className='mx-auto mb-4 grid h-8 w-8 place-items-center rounded-2xl bg-[linear-gradient(rgb(50,0,255)_0%,rgb(150,0,255))] text-xl font-black text-[#110d1d] shadow-lg shadow-violet-500/20'>
            P
          </div>
          <h1 className='text-2xl font-semibold tracking-tight text-white'>
            Create your account
          </h1>
        </div>

        <form className='flex flex-col gap-3' onSubmit={signUp}>

          <label className='flex flex-col gap-2 text-sm font-medium text-slate-200'>
            <span>Email address</span>
            <input
              onChange={(e) => handleChange(e)}
              type='email'
              name='email'
              placeholder='name@email.com'
              value={credentials.email}
              autoComplete='email'
              required
              className='w-full rounded-xl border border-white/10 bg-[#10151d] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-slate-200'>
            <span>Password</span>
            <input
              onChange={(e) => handleChange(e)}
              type='password'
              name='psw'
              value={credentials.psw}
              placeholder='At least 8 characters'
              autoComplete='new-password'
              minLength={8}
              required
              className='w-full rounded-xl border border-white/10 bg-[#10151d] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15'
            />
          </label>

          <label className='flex flex-col gap-2 text-sm font-medium text-slate-200'>
            <span>Confirm password</span>
            <input
              onChange={(e) => handleChange(e)}
              type='password'
              name='cpsw'
              value={credentials.cpsw}
              placeholder='Re-enter your password'
              autoComplete='new-password'
              minLength={8}
              required
              className='w-full rounded-xl border border-white/10 bg-[#10151d] px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/15'
            />
          </label>

          <button
            type='submit'
            className='mt-1 w-full rounded-xl bg-[linear-gradient(rgb(50,0,255)_0%,rgb(150,0,255))] px-4 py-3 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300'
          >
            Create account
          </button>

        </form>

        <p className='mt-7 text-center text-sm text-slate-400'>
          Already have an account? {' '}
          <Navigator path='/'>
            <span className='font-semibold text-violet-300 transition hover:text-violet-200'>
              Sign-in
            </span>
          </Navigator>
        </p>
      </section>
      <ToastContainer />
    </main>
  )
}

export default signup
