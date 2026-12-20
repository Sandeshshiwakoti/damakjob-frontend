import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiHeart,
  FiSearch,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import heroImage from '../assets/hero_img.jpeg'

const audienceCards = [
  {
    icon: FiSearch,
    eyebrow: 'For job seekers',
    title: 'Find the right opportunity, not another dead end.',
    description:
      'Discover relevant roles, understand what employers need, and take your next career step with confidence.',
  },
  {
    icon: FiBriefcase,
    eyebrow: 'For employers',
    title: 'Reach capable people who are ready to contribute.',
    description:
      'Connect with local talent and spend less time searching for the people who can move your team forward.',
  },
]

const values = [
  {
    icon: FiTarget,
    title: 'Keep people at the center',
    description: 'Every decision starts with a real job seeker or employer.',
  },
  {
    icon: FiShield,
    title: 'Build trust through clarity',
    description: 'Make opportunities, needs, and next steps easier to understand.',
  },
  {
    icon: FiTrendingUp,
    title: 'Create meaningful progress',
    description: 'Focus on better connections that lead to lasting outcomes.',
  },
]

const About = () => {
  return (
    <main className='overflow-hidden bg-white'>
      <section className='relative isolate bg-[#faf9ff]'>
        <div className='absolute -left-24 top-20 -z-10 h-72 w-72 rounded-full bg-violet-100/80 blur-3xl' />
        <div className='mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-24'>
          <div className='max-w-2xl'>
            <p className='mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-bold text-violet-700'>
              <FiUsers />
              About DamakJob
            </p>
            <h1 className='text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl'>
              Good opportunities should be easier to find.
            </h1>
            <p className='mt-6 max-w-xl text-lg leading-8 text-slate-600'>
              DamakJob exists to close the gap between people looking for work
              and employers looking for the right people.
            </p>
          </div>

          <div className='relative mx-auto w-full max-w-xl'>
            <div className='absolute -right-5 -top-5 h-32 w-32 rounded-tr-[2rem] border-r-2 border-t-2 border-violet-300' />
            <div className='relative overflow-hidden rounded-[2rem] bg-violet-100 shadow-2xl shadow-violet-200/70'>
              <img
                src={heroImage}
                alt='A community-focused view in Damak'
                className='aspect-[1.35] w-full object-cover'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent' />
              <div className='absolute bottom-0 left-0 max-w-sm p-7 text-white sm:p-9'>
                <p className='text-xs font-bold uppercase tracking-[0.2em] text-violet-200'>
                  Our purpose
                </p>
                <p className='mt-2 text-2xl font-bold leading-tight'>
                  Better connections. Stronger communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24'>
        <div className='grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start'>
          <div>
            <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-700'>
              The problem we saw
            </p>
            <h2 className='mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl'>
              The search keeps happening on both sides.
            </h2>
          </div>

          <div className='border-l-2 border-violet-200 pl-6 sm:pl-8'>
            <p className='text-lg leading-8 text-slate-600'>
              Employers need dependable employees, yet capable candidates remain
              difficult to find. At the same time, job seekers are searching for
              the right work but struggle to discover opportunities that match
              their needs.
            </p>
            <p className='mt-5 text-lg font-semibold leading-8 text-slate-900'>
              We are building a simpler bridge between the people creating jobs
              and the people ready to do them.
            </p>
          </div>
        </div>

        <div className='mt-12 grid gap-5 md:grid-cols-2'>
          {audienceCards.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.eyebrow}
                className='group rounded-[1.75rem] border border-violet-100 bg-[#faf9ff] p-7 transition hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-100/70 sm:p-9'
              >
                <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-xl text-violet-700'>
                  <Icon />
                </div>
                <p className='mt-6 text-xs font-bold uppercase tracking-[0.18em] text-violet-700'>
                  {card.eyebrow}
                </p>
                <h3 className='mt-3 max-w-md text-2xl font-extrabold leading-tight text-slate-950'>
                  {card.title}
                </h3>
                <p className='mt-4 leading-7 text-slate-600'>
                  {card.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <section className='bg-slate-950 py-16 text-white lg:py-24'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
          <div className='grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end'>
            <div>
              <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-300'>
                What guides us
              </p>
              <h2 className='mt-4 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl'>
                A people-first platform, built for practical results.
              </h2>
            </div>
            <p className='max-w-xl text-lg leading-8 text-slate-300 lg:justify-self-end'>
              We believe a better job market starts with human connections made
              clear, accessible, and easier to act on.
            </p>
          </div>

          <div className='mt-12 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-3'>
            {values.map((value) => {
              const Icon = value.icon
              return (
                <article key={value.title} className='bg-slate-950 p-7 sm:p-8'>
                  <Icon className='text-2xl text-violet-300' />
                  <h3 className='mt-6 text-lg font-bold'>{value.title}</h3>
                  <p className='mt-3 leading-7 text-slate-400'>
                    {value.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20'>
        <div className='relative overflow-hidden rounded-[2rem] bg-violet-700 px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12 lg:py-12'>
          <div className='absolute -right-20 -top-24 h-64 w-64 rounded-full border-[36px] border-white/10' />
          <div className='relative max-w-2xl'>
            <div className='flex items-center gap-2 text-sm font-bold text-violet-100'>
              <FiHeart />
              Your next step matters
            </div>
            <h2 className='mt-4 text-3xl font-extrabold leading-tight sm:text-4xl'>
              Take part in a better way to find work and talent.
            </h2>
          </div>
          <div className='relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0'>
            <Link
              to='/signupseekers'
              className='inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-violet-700 transition hover:-translate-y-0.5'
            >
              Find a job
              <FiArrowRight />
            </Link>
            <Link
              to='/signup'
              className='inline-flex items-center justify-center gap-2 rounded-full border border-violet-300 px-6 py-3.5 font-bold text-white transition hover:bg-violet-600'
            >
              <FiCheckCircle />
              Hire talent
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default About