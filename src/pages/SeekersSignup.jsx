import { useState } from 'react'
import { Link } from 'react-router-dom'
import { signInWithPopup } from 'firebase/auth'
import { FiArrowLeft, FiBriefcase, FiEye, FiEyeOff, FiMapPin, FiUser } from 'react-icons/fi'
import { auth, provider } from '../firebase'
import googleIcon from '../assets/google_icon.png'

const initialForm = {
  fullName: '',
  address: '',
  phone: '',
  email: '',
  password: '',
  currentLocation: '',
}

const inputClassName = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100'

const SeekersSignup = () => {
  const [form, setForm] = useState(initialForm)
  const [showPassword, setShowPassword] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [googleError, setGoogleError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setGoogleError('')
    // Log the submitted profile fields without exposing the password.
    console.log('Job seeker signup data:', {
      ...form,
      password: '[REDACTED]',
    })
    setSubmitted(true)
  }

  const handleGoogleSignup = async () => {
    try {
      setGoogleLoading(true)
      setGoogleError('')
      await signInWithPopup(auth, provider)
    } catch (error) {
      setGoogleError(error.message || 'Google sign-up could not be completed. Please try again.')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <main className='min-h-[calc(100vh-5rem)] bg-[#faf9ff] px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-violet-200/50 lg:grid-cols-[0.85fr_1.15fr]'>
        <aside className='relative hidden flex-col justify-between overflow-hidden bg-violet-700 p-10 text-white lg:flex'>
          <div className='absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10' />
          <div className='absolute -bottom-36 -left-28 h-96 w-96 rounded-full bg-violet-600' />

          <div className='relative'>
            <Link to='/' className='inline-flex items-center gap-2 text-sm font-semibold text-violet-100 hover:text-white'>
              <FiArrowLeft />
              Back to home
            </Link>
          </div>

          <div className='relative py-12'>
            <span className='mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl'>
              <FiBriefcase />
            </span>
            <p className='text-sm font-bold uppercase tracking-[0.2em] text-violet-200'>For job seekers</p>
            <h1 className='mt-4 text-4xl font-extrabold leading-tight'>
              Your next chapter starts with one step.
            </h1>
            <p className='mt-5 max-w-sm leading-7 text-violet-100'>
              Create your profile and get ready to find work that fits your goals and your life.
            </p>
          </div>

          <div className='relative flex items-center gap-3 border-t border-white/20 pt-6 text-sm text-violet-100'>
            <FiMapPin className='text-lg' />
            Your next opportunity could be closer than you think.
          </div>
        </aside>

        <section className='p-6 sm:p-9 lg:p-10'>
          <div className='mb-7 lg:hidden'>
            <Link to='/' className='inline-flex items-center gap-2 text-sm font-semibold text-violet-700'>
              <FiArrowLeft />
              Back to home
            </Link>
          </div>

          <div className='mb-7'>
            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-xl text-violet-700'>
              <FiUser />
            </div>
            <p className='text-sm font-semibold text-violet-700'>Create your account</p>
            <h2 className='mt-1 text-3xl font-extrabold tracking-tight text-slate-900'>Join as a job seeker</h2>
            <p className='mt-2 text-sm leading-6 text-slate-500'>
              Add your details to get started. Fields marked with * are required.
            </p>
          </div>

          <button
            type='button'
            onClick={handleGoogleSignup}
            disabled={googleLoading}
            className='flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-60'
          >
            <img
              src={googleIcon}
              alt=''
              width={20}
              height={20}
              className='!h-5 !w-5 shrink-0 object-contain'
            />
            {googleLoading ? 'Connecting to Google...' : 'Continue with Google'}
          </button>

          {googleError && (
            <p role='alert' className='mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700'>
              {googleError}
            </p>
          )}

          <div className='my-6 flex items-center gap-3'>
            <span className='h-px flex-1 bg-slate-200' />
            <span className='text-xs font-semibold uppercase tracking-wider text-slate-400'>or sign up with email</span>
            <span className='h-px flex-1 bg-slate-200' />
          </div>

          <form onSubmit={handleSubmit} className='grid gap-x-4 gap-y-4 sm:grid-cols-2'>
            <label className='text-sm font-semibold text-slate-700'>
              Full name *
              <input
                autoComplete='name'
                className={inputClassName}
                name='fullName'
                onChange={handleChange}
                placeholder='Your full name'
                required
                type='text'
                value={form.fullName}
              />
            </label>

            <label className='text-sm font-semibold text-slate-700'>
              Phone number *
              <input
                autoComplete='tel'
                className={inputClassName}
                name='phone'
                onChange={handleChange}
                placeholder='+1 (555) 000-0000'
                required
                type='tel'
                value={form.phone}
              />
            </label>

            <label className='text-sm font-semibold text-slate-700 sm:col-span-2'>
              Email address *
              <input
                autoComplete='email'
                className={inputClassName}
                name='email'
                onChange={handleChange}
                placeholder='you@example.com'
                required
                type='email'
                value={form.email}
              />
            </label>

            <label className='text-sm font-semibold text-slate-700 sm:col-span-2'>
              Address *
              <textarea
                autoComplete='street-address'
                className={`${inputClassName} min-h-20 resize-y`}
                name='address'
                onChange={handleChange}
                placeholder='Street, city, and postal code'
                required
                rows='2'
                value={form.address}
              />
            </label>

            <label className='text-sm font-semibold text-slate-700 sm:col-span-2'>
              Current location *
              <input
                autoComplete='address-level2'
                className={inputClassName}
                name='currentLocation'
                onChange={handleChange}
                placeholder='City or town'
                required
                type='text'
                value={form.currentLocation}
              />
            </label>

            {/* Groups the password label and field across the full form width. */}
            <div className='col-span-full'>
              <label htmlFor='seeker-password' className='text-sm font-semibold text-slate-700'>
                Password *
              </label>
              {/* Positions the visibility toggle inside the password field. */}
              <div className='relative mt-2'>
                <input
                  id='seeker-password'
                  autoComplete='new-password'
                  className={`${inputClassName} mt-0 pr-14`}
                  minLength='6'
                  name='password'
                  onChange={handleChange}
                  placeholder='At least 6 characters'
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                />
                {/* Shows or hides the password without submitting the form. */}
                <button
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className='absolute left-auto right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-lg text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600'
                  style={{ left: 'auto', right: '0.75rem' }}
                  onClick={() => setShowPassword((visible) => !visible)}
                  type='button'
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {submitted && (
              <p role='status' className='rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 sm:col-span-2'>
                Your details have been captured. Account creation still needs to be connected to a registration service.
              </p>
            )}

            {/* Submits the job seeker signup form. */}
            <button
              className='col-span-full mt-1 flex min-h-12 w-fit min-w-56 justify-self-start items-center justify-center rounded-xl bg-violet-700 px-5 py-3.5 font-bold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 mt-5'
              type='submit'
            >
              Create job seeker account
            </button>
          </form>

          <p className='mt-6 text-center text-sm text-slate-500'>
            Already have an account?{' '}
            <Link to='/loginseekers' className='font-bold text-violet-700 hover:text-violet-900'>
              Log in
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}

export default SeekersSignup
