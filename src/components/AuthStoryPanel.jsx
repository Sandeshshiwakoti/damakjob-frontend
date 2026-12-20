import { Link } from 'react-router-dom'
import { FiArrowLeft, FiBriefcase, FiMapPin, FiUser } from 'react-icons/fi'

const JobSeekerIllustration = () => (
  <svg
    viewBox='0 0 520 230'
    role='img'
    aria-label='A job seeker carrying a resume and moving toward a new opportunity'
    className='auth-story-illustration mt-7 w-full'
  >
    <path d='M0 184h520v46H0z' fill='#fff' opacity='.08' />
    <path d='M20 184V88h72v96m10 0V55h82v129m10 0V103h68v81' fill='#fff' opacity='.1' />
    <path d='M32 105h12v12H32zm25 0h12v12H57zm25 0h12v12H82zM120 73h13v13h-13zm28 0h13v13h-13zm-28 27h13v13h-13zm28 0h13v13h-13zm-28 27h13v13h-13zm28 0h13v13h-13z' fill='#fff' opacity='.56' />
    <path d='M35 184h424' stroke='#fff' strokeOpacity='.45' strokeWidth='2' />
    <path className='auth-story-route' d='M92 207c80-35 142-18 205-38 44-14 80-31 133-30' fill='none' stroke='#ddd2ff' strokeDasharray='5 8' strokeLinecap='round' strokeWidth='3' />
    <g className='auth-story-seeker'>
      <ellipse cx='231' cy='188' rx='33' ry='6' fill='#1d1650' opacity='.24' />
      <path className='auth-story-leg-back' d='m222 153-9 29' stroke='#f4d0b1' strokeLinecap='round' strokeWidth='9' />
      <path className='auth-story-leg-front' d='m244 153 11 29' stroke='#f4d0b1' strokeLinecap='round' strokeWidth='9' />
      <path d='m210 184 9 1m34-1 10 1' stroke='#fff' strokeLinecap='round' strokeWidth='6' />
      <path d='M214 111q18-12 37 0l6 44q-26 9-51 0z' fill='#f4b655' />
      <path d='m216 119-18 22m47-22 12 20' fill='none' stroke='#f4b655' strokeLinecap='round' strokeWidth='8' />
      <circle cx='233' cy='91' r='15' fill='#d89a78' />
      <path d='M218 91q2-19 18-18 13 1 14 18l-5-5q-11 3-21-5z' fill='#292342' />
      <g className='auth-story-resume'>
        <path d='m187 133 25-3 4 35-25 3z' fill='#fff' />
        <path d='m193 142 13-1m-12 7 15-2m-14 8 10-1' stroke='#927bc8' strokeLinecap='round' strokeWidth='2' />
      </g>
    </g>
    <g className='auth-story-opportunity'>
      <rect x='360' y='66' width='123' height='38' rx='12' fill='#fff' />
      <circle cx='379' cy='85' r='9' fill='#e9e1ff' />
      <path d='m375 85 3 3 6-7' fill='none' stroke='#6d4ac2' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' />
      <text x='394' y='82' fill='#413361' fontSize='9' fontWeight='700'>NEW OPPORTUNITY</text>
      <text x='394' y='94' fill='#82769e' fontSize='8'>A fresh start is closer</text>
    </g>
    <circle className='auth-story-sparkle' cx='463' cy='126' r='5' fill='#ffd783' />
  </svg>
)

const EmployerIllustration = () => (
  <svg
    viewBox='0 0 520 230'
    role='img'
    aria-label='An employer reviewing candidate profiles and building a team'
    className='auth-story-illustration mt-7 w-full'
  >
    <path d='M0 184h520v46H0z' fill='#fff' opacity='.08' />
    <path d='M24 184V82h70v102m10 0V54h82v130m10 0V96h72v88' fill='#fff' opacity='.1' />
    <path d='M36 100h12v12H36zm25 0h12v12H61zm25 0h12v12H86zM123 72h13v13h-13zm28 0h13v13h-13zm-28 27h13v13h-13zm28 0h13v13h-13zm-28 27h13v13h-13zm28 0h13v13h-13z' fill='#fff' opacity='.56' />
    <path d='M33 184h450' stroke='#fff' strokeOpacity='.45' strokeWidth='2' />

    <g className='auth-story-candidate-card auth-story-candidate-one'>
      <rect x='292' y='48' width='105' height='36' rx='10' fill='#fff' />
      <circle cx='309' cy='66' r='9' fill='#d9f0e5' />
      <path d='M305 69q4-8 8 0m-6-5a2 2 0 1 0 4 0 2 2 0 1 0-4 0' fill='#43876a' />
      <path d='M326 61h55m-55 9h39' stroke='#ada3c5' strokeLinecap='round' strokeWidth='3' />
    </g>
    <g className='auth-story-candidate-card auth-story-candidate-two'>
      <rect x='344' y='94' width='105' height='36' rx='10' fill='#fff' />
      <circle cx='361' cy='112' r='9' fill='#ffebcf' />
      <path d='M357 115q4-8 8 0m-6-5a2 2 0 1 0 4 0 2 2 0 1 0-4 0' fill='#aa7440' />
      <path d='M378 107h55m-55 9h39' stroke='#ada3c5' strokeLinecap='round' strokeWidth='3' />
    </g>

    <g className='auth-story-employer'>
      <ellipse cx='217' cy='188' rx='40' ry='6' fill='#172332' opacity='.25' />
      <path d='M197 158h39v29h-39z' fill='#d9e3eb' />
      <path d='M190 186v7m54-7v7' stroke='#d9e3eb' strokeLinecap='round' strokeWidth='4' />
      <circle cx='216' cy='98' r='16' fill='#c98769' />
      <path d='M200 97q2-18 19-17 13 1 14 17l-5-5q-13 3-23-4z' fill='#263446' />
      <path d='M198 119q18-13 37 0l8 40h-55z' fill='#54b6aa' />
      <path className='auth-story-employer-arm' d='m201 125-20 24m53-24 19 24' fill='none' stroke='#c98769' strokeLinecap='round' strokeWidth='8' />
      <path d='M164 151h105v9H164z' fill='#edf1f8' />
      <path d='M174 160v25m84-25v25' stroke='#d9e3eb' strokeLinecap='round' strokeWidth='4' />
      <rect x='226' y='128' width='31' height='22' rx='3' fill='#263446' />
      <path d='M230 132h23v14h-23z' fill='#d8edee' />
    </g>

    <path className='auth-story-team-link' d='M269 174c31 1 46-9 61-20' fill='none' stroke='#c9f1e4' strokeDasharray='4 6' strokeLinecap='round' strokeWidth='3' />
    <circle className='auth-story-team-check' cx='332' cy='151' r='9' fill='#c9f1e4' />
    <path d='m328 151 3 3 5-6' fill='none' stroke='#254c4b' strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' />
    <g className='auth-story-team-badge'>
      <rect x='384' y='151' width='104' height='29' rx='14.5' fill='#fff' />
      <circle cx='400' cy='165.5' r='4' fill='#49b58e' />
      <text x='411' y='169' fill='#334b50' fontSize='9' fontWeight='700'>TEAM GROWING</text>
    </g>
  </svg>
)

const AuthStoryPanel = ({
  audience,
  title,
  description,
  footnote,
}) => {
  const isEmployer = audience === 'employer'
  const accentColor = isEmployer ? 'text-teal-200' : 'text-violet-200'

  return (
    <aside
      className={`relative flex flex-col justify-between overflow-hidden p-6 text-white sm:p-8 lg:p-10 ${
        isEmployer ? 'bg-slate-900' : 'bg-violet-700'
      }`}
    >
      <div className='pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/10' />
      <div
        className={`pointer-events-none absolute -bottom-36 -left-28 h-96 w-96 rounded-full ${
          isEmployer ? 'bg-teal-700/40' : 'bg-violet-600'
        }`}
      />

      <div className='relative z-10'>
        <Link
          to='/'
          className='inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition hover:text-white'
        >
          <FiArrowLeft />
          Back to home
        </Link>

        <div className='mt-7 flex items-center gap-3'>
          <span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-xl'>
            {isEmployer ? <FiBriefcase /> : <FiUser />}
          </span>
          <p className={`text-xs font-bold uppercase tracking-[0.18em] ${accentColor}`}>
            {isEmployer ? 'For employers' : 'For job seekers'}
          </p>
        </div>

        <h1 className='mt-5 max-w-md text-3xl font-extrabold leading-tight sm:text-4xl'>
          {title}
        </h1>
        <p className='mt-4 max-w-md text-sm leading-7 text-white/80 sm:text-base'>
          {description}
        </p>

        {isEmployer ? <EmployerIllustration /> : <JobSeekerIllustration />}
      </div>

      <div className='relative z-10 mt-6 flex items-center gap-3 border-t border-white/20 pt-5 text-sm text-white/85'>
        <FiMapPin className={accentColor} />
        {footnote}
      </div>
    </aside>
  )
}

export default AuthStoryPanel
