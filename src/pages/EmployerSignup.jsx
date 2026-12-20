import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithPopup } from 'firebase/auth'
import {
  FiEye,
  FiEyeOff,
  FiUser,
} from 'react-icons/fi'
import { auth, provider } from '../firebase'
import googleIcon from '../assets/google_icon.png'
import AuthStoryPanel from '../components/AuthStoryPanel'

const inputClassName = 'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-100'

const EmployerSignup = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [googleError, setGoogleError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'employer',
    password: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // Log the submitted profile fields without exposing the password.
    console.log('Employer signup data:', {
      ...form,
      password: '[REDACTED]',
    })
    navigate('/')
  }

  const handleGoogleSignup = async () => {
    try {
      setGoogleLoading(true)
      setGoogleError('')

      const { user } = await signInWithPopup(auth, provider)
      const googleData = {
        name: user.displayName || '',
        email: user.email || '',
        phone: user.phoneNumber || '',
        role: 'employer',
        googleId: user.uid,
      }

      console.log('Google Employer:', googleData)
      navigate('/')
    } catch (error) {
      setGoogleError(error.message || 'Google sign-up could not be completed. Please try again.')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <main className='min-h-[calc(100vh-5rem)] bg-[#faf9ff] px-4 py-10 sm:px-6 lg:px-8'>
      <div className='mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-teal-100 lg:grid-cols-[0.85fr_1.15fr]'>
        <AuthStoryPanel
          audience='employer'
          title='Build a team that can move your business forward.'
          description='Create your employer profile and get ready to meet local people who are eager to contribute.'
          footnote='Great work starts with the right people.'
        />

        <section className='p-6 sm:p-9 lg:p-10'>
          <div className='mb-7'>
            <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-xl text-teal-700'>
              <FiUser />
            </div>
            <p className='text-sm font-semibold text-teal-700'>Create your account</p>
            <h2 className='mt-1 text-3xl font-extrabold tracking-tight text-slate-900'>Join as an employer</h2>
            <p className='mt-2 text-sm leading-6 text-slate-500'>
              Set up your profile to start finding great talent.
            </p>
          </div>

          <button
            type='button'
            onClick={handleGoogleSignup}
            disabled={googleLoading}
            className='flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-60'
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
              Company / employer name *
              <input
                autoComplete='organization'
                className={inputClassName}
                name='name'
                onChange={handleChange}
                placeholder='Your company name'
                required
                type='text'
                value={form.name}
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
                placeholder='you@company.com'
                required
                type='email'
                value={form.email}
              />
            </label>

            <div className='col-span-full'>
              <label htmlFor='employer-password' className='text-sm font-semibold text-slate-700'>
                Password *
              </label>
              <div className='relative mt-2'>
                <input
                  id='employer-password'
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

            <button
              type='submit'
              className='col-span-full mt-1 flex min-h-12 w-full items-center justify-center rounded-xl bg-teal-700 px-5 py-3.5 font-bold text-white shadow-lg shadow-teal-200 transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700'
            >
              Create employer account
            </button>
          </form>

          <p className='mt-6 text-center text-sm text-slate-500'>
            Already registered?{' '}
            <Link to='/login' className='font-bold text-teal-700 hover:text-teal-900'>
              Log in
            </Link>
          </p>

          <p className='mt-5 text-center text-xs text-slate-400'>
            By registering, you agree to our Terms &amp; Privacy Policy.
          </p>
        </section>
      </div>
    </main>
  )
}

export default EmployerSignup
