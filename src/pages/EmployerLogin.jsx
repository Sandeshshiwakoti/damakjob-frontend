import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth'
import {
  FiEye,
  FiEyeOff,
  FiUser,
} from 'react-icons/fi'
import { auth, provider } from '../firebase'
import googleIcon from '../assets/google_icon.png'
import AuthStoryPanel from '../components/AuthStoryPanel'

const EmployerLogin = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    // Log the submitted email while keeping the password out of browser logs.
    console.log('Employer login data:', {
      email,
      password: '[REDACTED]',
    })

    try {
      setLoading(true)
      setError('')
      setNotice('')
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (loginError) {
      setError(
        loginError.code === 'auth/invalid-credential'
          ? 'The email or password you entered is incorrect.'
          : loginError.message || 'We could not sign you in. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)
      setError('')
      setNotice('')
      await signInWithPopup(auth, provider)
      navigate('/')
    } catch (loginError) {
      setError(loginError.message || 'Google sign-in could not be completed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      setError('Enter your email address first, then choose Forgot password.')
      setNotice('')
      return
    }

    try {
      setError('')
      setNotice('')
      await sendPasswordResetEmail(auth, email.trim())
      setNotice('Password reset instructions have been sent to your email.')
    } catch (resetError) {
      setError(resetError.message || 'We could not send a password reset email. Please try again.')
    }
  }

  return (
    <main className='min-h-[calc(100vh-5rem)] bg-[#faf9ff] px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-teal-100 lg:grid-cols-[0.85fr_1.15fr]'>
        <AuthStoryPanel
          audience='employer'
          title='Welcome back. Let’s find your next great teammate.'
          description='Continue your search and connect with people whose skills can help your business grow.'
          footnote='Strong teams help local businesses thrive.'
        />

        <section className='p-6 sm:p-9 lg:p-12'>
          <div className='mb-8'>
            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-xl text-teal-700'>
              <FiUser />
            </div>
            <p className='text-sm font-semibold text-teal-700'>Employer portal</p>
            <h2 className='mt-1 text-3xl font-extrabold tracking-tight text-slate-900'>Welcome back</h2>
            <p className='mt-2 text-sm leading-6 text-slate-500'>
              Sign in to continue building your team.
            </p>
          </div>

          <button
            type='button'
            onClick={handleGoogleLogin}
            disabled={loading}
            className='flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <img
              src={googleIcon}
              alt=''
              width={20}
              height={20}
              className='!h-5 !w-5 shrink-0 object-contain'
            />
            {loading ? 'Connecting...' : 'Continue with Google'}
          </button>

          <div className='my-6 flex items-center gap-3'>
            <span className='h-px flex-1 bg-slate-200' />
            <span className='text-xs font-semibold uppercase tracking-wider text-slate-400'>or sign in with email</span>
            <span className='h-px flex-1 bg-slate-200' />
          </div>

          {error && (
            <p role='alert' className='mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700'>
              {error}
            </p>
          )}
          {notice && (
            <p role='status' className='mb-4 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800'>
              {notice}
            </p>
          )}

          <form onSubmit={handleSubmit} className='space-y-5'>
            <label className='block text-sm font-semibold text-slate-700' htmlFor='employer-email'>
              Email address
              <input
                id='employer-email'
                autoComplete='email'
                className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100'
                onChange={(event) => setEmail(event.target.value)}
                placeholder='you@company.com'
                required
                type='email'
                value={email}
              />
            </label>

            <div>
              <label className='block text-sm font-semibold text-slate-700' htmlFor='employer-login-password'>
                Password
              </label>
              <div className='relative mt-2'>
                <input
                  id='employer-login-password'
                  autoComplete='current-password'
                  className='w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100'
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder='Enter your password'
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  type='button'
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className='absolute left-auto right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-lg text-slate-500 transition hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-teal-600'
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <div className='flex justify-end'>
              <button
                type='button'
                onClick={handlePasswordReset}
                className='text-sm font-semibold text-teal-700 hover:text-teal-900'
              >
                Forgot password?
              </button>
            </div>

            <button
              type='submit'
              disabled={loading}
              className='flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-700 px-5 py-3.5 font-bold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60'
            >
              {loading ? 'Signing in...' : 'Sign in to your account'}
            </button>
          </form>

          <p className='mt-7 text-center text-sm text-slate-500'>
            New to the employer portal?{' '}
            <Link to='/signup' className='font-bold text-teal-700 hover:text-teal-900'>
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}

export default EmployerLogin
