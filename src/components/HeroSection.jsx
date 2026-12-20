import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiBriefcase, FiMapPin } from 'react-icons/fi'
import heroImage from '../assets/hero_img.jpeg'

const HeroSection = () => {
  return (
    <section className='relative isolate overflow-hidden bg-[#faf9ff]'>
      <div className='absolute -left-32 top-12 -z-10 h-80 w-80 rounded-full bg-violet-100/70 blur-3xl' />
      <div className='mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12 lg:py-16'>
        <div className='max-w-2xl'>
          <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm'>
            <span className='h-2 w-2 rounded-full bg-violet-500' />
            दमकबाट सुरु, अवसर सबैका लागि
          </div>

          <h1 className='text-4xl font-extrabold leading-[1.3] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl'>
            सीप भएका हातलाई{' '}
            <span className='relative text-violet-700'>
              अवसरसँग जोडौँ।
              <span className='absolute -bottom-1 left-0 -z-10 h-3 w-full rounded-full bg-violet-200/70' />
            </span>
          </h1>

          <p className='mt-6 max-w-xl text-lg leading-9 text-slate-600'>
            काम खोज्ने व्यक्ति र योग्य कर्मचारी खोज्ने रोजगारदाताबीचको दूरी
            घटाउने हाम्रो प्रयास हो—ताकि सही अवसर सही मानिससम्म पुगोस् र स्थानीय
            समुदायको आर्थिक भविष्य बलियो बनोस्।
          </p>

          <div className='mt-9 flex flex-col gap-3 sm:flex-row'>
            <Link
              to='/signupseekers'
              className='inline-flex items-center justify-center gap-2 rounded-full bg-violet-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-800'
            >
              काम खोज्न सुरु गर्नुहोस्
              <FiArrowUpRight className='text-lg' />
            </Link>
            <Link
              to='/signup'
              className='inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700'
            >
              कर्मचारी खोज्दै हुनुहुन्छ?
            </Link>
          </div>

          <div className='mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-violet-100 pt-6 text-sm font-medium text-slate-600'>
            <span className='inline-flex items-center gap-2'>
              <FiBriefcase className='text-lg text-violet-600' />
              रोजगारी र प्रतिभाबीचको पुल
            </span>
            <span className='inline-flex items-center gap-2'>
              <FiMapPin className='text-lg text-violet-600' />
              स्थानीय अवसर, स्थानीय विकास
            </span>
          </div>
        </div>

        <div className='relative mx-auto w-full max-w-2xl lg:ml-auto'>
          <div className='absolute -right-4 -top-4 h-28 w-28 rounded-tr-[2rem] border-r-2 border-t-2 border-violet-300 sm:-right-6 sm:-top-6 sm:h-36 sm:w-36' />
          <div className='relative overflow-hidden rounded-[2rem] bg-violet-100 shadow-2xl shadow-violet-200/70'>
            <img
              src={heroImage}
              alt='अवसर र समुदायलाई जोड्ने प्रतीकात्मक दृश्य'
              className='aspect-[1.18] w-full object-cover sm:aspect-[1.25] lg:aspect-[1.08]'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/5' />
            <div className='absolute inset-x-0 bottom-0 p-6 text-white sm:p-8'>
              <p className='text-xs font-bold uppercase tracking-[0.15em] text-violet-200'>
                समुदायको प्रगति रोजगारीबाट
              </p>
              <p className='mt-2 max-w-sm text-2xl font-bold leading-snug sm:text-3xl'>
                एउटा सही अवसरले परिवार र समुदाय दुवैको भविष्य बदल्न सक्छ।
              </p>
            </div>
          </div>

          <div className='absolute right-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl border border-white/80 bg-white px-3 py-2 shadow-xl shadow-slate-900/10 sm:right-8 sm:top-8 sm:max-w-none'>
            <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-base text-violet-700'>
              <FiBriefcase />
            </span>
            <div>
              <p className='text-xs font-bold text-slate-900'>नयाँ सुरुवात</p>
              <p className='mt-0.5 text-[10px] text-slate-500'>अवसर खोज्ने पहिलो कदम</p>
            </div>
            <FiArrowUpRight className='ml-1 text-base text-violet-700' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
