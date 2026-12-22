import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiBriefcase } from 'react-icons/fi'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className='border-t border-slate-200/80 text-slate-600'>
      <div className='mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-12'>
        <div className='max-w-xs'>
          <Link to='/' className='inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-blue-800'>
            <FiBriefcase className='text-teal-600' />
            <span>Damak<span className='text-teal-600'>Job</span></span>
          </Link>
          <p className='mt-3 text-sm font-semibold uppercase tracking-[0.18em] text-violet-700'>
            Your career gateway
          </p>
          <p className='mt-3 text-sm leading-6 text-slate-500'>
            Bringing local talent and opportunity together, one step at a time.
          </p>
        </div>

        <nav aria-label='Explore' className='flex flex-col items-start gap-3'>
          <h2 className='mb-1 text-sm font-bold uppercase tracking-wider text-slate-900'>Explore</h2>
          <Link to='/' className='text-sm transition hover:text-violet-700'>Home</Link>
          <Link to='/services' className='text-sm transition hover:text-violet-700'>Business Hub</Link>
          <Link to='/about' className='text-sm transition hover:text-violet-700'>About us</Link>
          <Link to='/contact' className='text-sm transition hover:text-violet-700'>Contact</Link>
        </nav>

        <nav aria-label='Job seekers' className='flex flex-col items-start gap-3'>
          <h2 className='mb-1 text-sm font-bold uppercase tracking-wider text-slate-900'>Job seekers</h2>
          <Link to='/loginseekers' className='text-sm transition hover:text-violet-700'>Sign in</Link>
          <Link to='/signupseekers' className='text-sm transition hover:text-violet-700'>Create an account</Link>
        </nav>

        <nav aria-label='Employers' className='flex flex-col items-start gap-3'>
          <h2 className='mb-1 text-sm font-bold uppercase tracking-wider text-slate-900'>Employers</h2>
          <Link to='/login' className='text-sm transition hover:text-violet-700'>Sign in</Link>
          <Link to='/signup' className='inline-flex items-center gap-1 text-sm font-semibold text-teal-700 transition hover:text-teal-900'>
            Create an account
            <FiArrowUpRight />
          </Link>
        </nav>
      </div>

      <div className='mx-auto flex max-w-7xl flex-col gap-2 border-t border-slate-200/80 px-5 py-5 text-xs text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12'>
        <p>© {year} DamakJob. All rights reserved.</p>
        <p className='font-medium text-violet-700'>Helping you find your next step.</p>
      </div>
    </footer>
  )
}

export default Footer
