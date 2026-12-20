import { Link } from 'react-router-dom'
import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiHeart,
  FiMapPin,
  FiSearch,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import HeroSection from '../components/HeroSection'

const audiences = [
  {
    icon: FiSearch,
    title: 'काम खोज्दै हुनुहुन्छ?',
    description:
      'आफ्नो सीप, रुचि र अनुभवसँग मेल खाने अवसरतर्फ अघि बढ्नुहोस्। तपाईंको अर्को सुरुवात यहीँबाट हुन सक्छ।',
    link: '/signupseekers',
    action: 'काम खोज्नेका रूपमा जोडिनुहोस्',
  },
  {
    icon: FiBriefcase,
    title: 'योग्य कर्मचारी खोज्दै हुनुहुन्छ?',
    description:
      'आफ्नो व्यवसायका लागि आवश्यक प्रतिभासम्म पुग्नुहोस् र स्थानीय रोजगारी सिर्जनामा योगदान दिनुहोस्।',
    link: '/signup',
    action: 'रोजगारदाताका रूपमा जोडिनुहोस्',
  },
]

const goals = [
  {
    icon: FiCheckCircle,
    title: 'सीपको सम्मान',
    description:
      'मानिसको सीप, परिश्रम र सम्भावनालाई उपयुक्त कामसँग जोड्ने वातावरण बनाउने।',
  },
  {
    icon: FiTrendingUp,
    title: 'स्थानीय अर्थतन्त्रमा बल',
    description:
      'स्थानीय व्यवसाय र कामदारलाई जोडेर अवसर र आम्दानी समुदायमै बढाउन सहयोग गर्ने।',
  },
  {
    icon: FiHeart,
    title: 'सबैका लागि पहुँच',
    description:
      'रोजगारी खोज्ने र कर्मचारी खोज्ने दुवैका लागि स्पष्ट र सहज बाटो बनाउने।',
  },
]

const steps = [
  {
    number: '०१',
    title: 'आफ्नो आवश्यकता बताउनुहोस्',
    description:
      'काम खोज्दै हुनुहुन्छ वा कर्मचारी चाहिएको छ—पहिले आफ्नो लक्ष्य स्पष्ट पार्नुहोस्।',
  },
  {
    number: '०२',
    title: 'उपयुक्त अवसरतर्फ अघि बढ्नुहोस्',
    description:
      'कामदारले आफ्नो रुचि र सीपसँग मिल्ने बाटो खोज्छन्; रोजगारदाताले आवश्यक प्रतिभा खोज्छन्।',
  },
  {
    number: '०३',
    title: 'सम्पर्क र सहकार्य सुरु गर्नुहोस्',
    description:
      'सही भेटले रोजगारी, व्यवसायको वृद्धि र समुदायको प्रगतिका लागि नयाँ ढोका खोल्छ।',
  },
]

const Home = () => {
  return (
    <main>
      <HeroSection />

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24'>
        <div className='grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start'>
          <div>
            <p className='text-sm font-bold uppercase tracking-[0.16em] text-violet-700'>
              हामीले देखेको आवश्यकता
            </p>
            <h2 className='mt-4 text-3xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-4xl'>
              काम गर्ने चाहना छ। कामदारको आवश्यकता छ। भेट्ने बाटो अझै सहज छैन।
            </h2>
          </div>
          <div className='border-l-2 border-violet-200 pl-6 sm:pl-8'>
            <p className='text-lg leading-9 text-slate-600'>
              धेरै मानिस अवसर खोजिरहेका छन्, र धेरै रोजगारदाता भरपर्दो कर्मचारी
              खोजिरहेका छन्। तर सही जानकारी र सही सम्पर्क नहुँदा दुवै पक्षको
              समय र सम्भावना खेर जान सक्छ।
            </p>
            <p className='mt-4 text-lg font-semibold leading-9 text-slate-900'>
              DamakJob यही दूरी घटाउन बनेको स्थानीय रोजगारी मञ्च हो—मानिस,
              व्यवसाय र अवसरलाई एउटै उद्देश्यमा जोड्न।
            </p>
          </div>
        </div>

        <div className='mt-12 grid gap-5 md:grid-cols-2'>
          {audiences.map((audience) => {
            const Icon = audience.icon
            return (
              <article
                key={audience.title}
                className='rounded-[1.75rem] border border-violet-100 bg-[#faf9ff] p-7 transition hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-xl hover:shadow-violet-100/70 sm:p-9'
              >
                <span className='flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-xl text-violet-700'>
                  <Icon />
                </span>
                <h3 className='mt-6 text-2xl font-extrabold text-slate-950'>
                  {audience.title}
                </h3>
                <p className='mt-3 max-w-lg leading-8 text-slate-600'>
                  {audience.description}
                </p>
                <Link
                  to={audience.link}
                  className='mt-6 inline-flex items-center gap-2 font-bold text-violet-700 transition hover:gap-3'
                >
                  {audience.action}
                  <FiArrowRight />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className='bg-slate-950 py-16 text-white lg:py-24'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
          <div className='grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end'>
            <div>
              <p className='text-sm font-bold uppercase tracking-[0.16em] text-violet-300'>
                रोजगारीभन्दा ठूलो उद्देश्य
              </p>
              <h2 className='mt-4 max-w-2xl text-3xl font-extrabold leading-snug sm:text-4xl'>
                एउटा अवसरले व्यक्ति मात्र होइन, परिवार र समाजलाई पनि अघि बढाउँछ।
              </h2>
            </div>
            <p className='text-lg leading-9 text-slate-300'>
              हामी यस्तो भविष्य निर्माणमा विश्वास गर्छौँ जहाँ कामको सम्मान
              हुन्छ, व्यवसायले आवश्यक प्रतिभा भेट्छ र स्थानीय सम्भावना स्थानीय
              समुदायकै उन्नतिमा बदलिन्छ।
            </p>
          </div>

          <div className='mt-12 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-3'>
            {goals.map((goal) => {
              const Icon = goal.icon
              return (
                <article key={goal.title} className='bg-slate-950 p-7 sm:p-8'>
                  <Icon className='text-2xl text-violet-300' />
                  <h3 className='mt-6 text-lg font-bold'>{goal.title}</h3>
                  <p className='mt-3 leading-8 text-slate-400'>
                    {goal.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24'>
        <div className='text-center'>
          <p className='text-sm font-bold uppercase tracking-[0.16em] text-violet-700'>
            सरल सुरुवात, अर्थपूर्ण भेट
          </p>
          <h2 className='mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-snug tracking-tight text-slate-950 sm:text-4xl'>
            अवसर र प्रतिभालाई जोड्ने हाम्रो तरिका
          </h2>
        </div>

        <div className='mt-12 grid gap-5 md:grid-cols-3'>
          {steps.map((step) => (
            <article
              key={step.number}
              className='rounded-2xl border border-slate-200 bg-white p-6 sm:p-7'
            >
              <span className='text-sm font-extrabold tracking-widest text-violet-700'>
                {step.number}
              </span>
              <h3 className='mt-4 text-xl font-extrabold text-slate-950'>
                {step.title}
              </h3>
              <p className='mt-3 leading-8 text-slate-600'>
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24'>
        <div className='relative overflow-hidden rounded-[2rem] bg-violet-700 px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12 lg:py-12'>
          <div className='absolute -right-20 -top-24 h-64 w-64 rounded-full border-[36px] border-white/10' />
          <div className='relative max-w-2xl'>
            <div className='flex items-center gap-2 text-sm font-bold text-violet-100'>
              <FiMapPin />
              दमक, कोशी प्रदेशबाट
            </div>
            <h2 className='mt-4 text-3xl font-extrabold leading-snug sm:text-4xl'>
              रोजगारी जोडौँ, समृद्ध समाज बनाऔँ।
            </h2>
            <p className='mt-3 leading-8 text-violet-100'>
              आफ्नो सीप वा आफ्नो व्यवसायको आवश्यकता लिएर DamakJob समुदायसँग
              जोडिनुहोस्।
            </p>
          </div>
          <div className='relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0'>
            <Link
              to='/signupseekers'
              className='inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-violet-700 transition hover:-translate-y-0.5'
            >
              काम खोज्दै छु
              <FiArrowRight />
            </Link>
            <Link
              to='/signup'
              className='inline-flex items-center justify-center gap-2 rounded-full border border-violet-300 px-6 py-3.5 font-bold text-white transition hover:bg-violet-600'
            >
              <FiUsers />
              कर्मचारी चाहियो
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
