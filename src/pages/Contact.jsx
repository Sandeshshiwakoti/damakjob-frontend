import { useState } from 'react'
import {
  FiArrowUpRight,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi'

const teamMembers = [
  {
    name: 'Team Member One',
    position: 'Community & Partnerships',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&q=80',
  },
  {
    name: 'Team Member Two',
    position: 'Employer Relations',
    photo:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=80',
  },
  {
    name: 'Team Member Three',
    position: 'Job Seeker Support',
    photo:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&h=240&q=80',
  },
]

const contactNumbers = ['9815945474', '9806858806']
const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

const JobSearchAnimation = () => (
  <svg
    viewBox='0 0 720 300'
    aria-hidden='true'
    className='contact-illustration mx-auto mt-8 w-full max-w-3xl'
  >
    <defs>
      <linearGradient id='contact-sky' x1='0' x2='1' y1='0' y2='1'>
        <stop offset='0%' stopColor='#f5f0ff' />
        <stop offset='100%' stopColor='#e9e2ff' />
      </linearGradient>
      <linearGradient id='contact-building' x1='0' x2='0' y1='0' y2='1'>
        <stop offset='0%' stopColor='#c7b9f4' />
        <stop offset='100%' stopColor='#a898dd' />
      </linearGradient>
    </defs>

    <rect width='720' height='300' rx='28' fill='url(#contact-sky)' />
    <circle cx='603' cy='54' r='25' fill='#fff' opacity='.72' />
    <circle cx='111' cy='57' r='4' fill='#a78bfa' opacity='.7' />
    <circle cx='151' cy='83' r='3' fill='#8b74d1' opacity='.65' />
    <circle cx='553' cy='93' r='4' fill='#a78bfa' opacity='.7' />

    <g fill='url(#contact-building)'>
      <path d='M34 144h102v117H34z' />
      <path d='M149 107h94v154h-94z' opacity='.82' />
      <path d='M256 132h72v129h-72z' opacity='.7' />
      <path d='M446 122h74v139h-74z' opacity='.72' />
      <path d='M531 91h112v170H531z' />
      <path d='M653 151h39v110h-39z' opacity='.74' />
    </g>
    <g fill='#f8f6ff' opacity='.9'>
      <path d='M48 160h13v13H48zm27 0h13v13H75zm27 0h13v13h-13zM48 186h13v13H48zm27 0h13v13H75zm27 0h13v13h-13zM48 212h13v13H48zm27 0h13v13H75zm27 0h13v13h-13z' />
      <path d='M164 125h13v13h-13zm27 0h13v13h-13zm27 0h13v13h-13zm-54 27h13v13h-13zm27 0h13v13h-13zm27 0h13v13h-13zm-54 27h13v13h-13zm27 0h13v13h-13zm27 0h13v13h-13z' />
      <path d='M545 109h14v14h-14zm29 0h14v14h-14zm29 0h14v14h-14zm-58 29h14v14h-14zm29 0h14v14h-14zm29 0h14v14h-14zm-58 29h14v14h-14zm29 0h14v14h-14zm29 0h14v14h-14zm-58 29h14v14h-14zm29 0h14v14h-14zm29 0h14v14h-14z' />
    </g>
    <path d='M0 261h720' stroke='#9c8acb' strokeWidth='3' />
    <path
      className='contact-route'
      d='M122 249c60-24 88-4 143-24 49-18 83-21 134-4 45 15 71 16 107 3'
      fill='none'
      stroke='#8b6ed0'
      strokeDasharray='5 9'
      strokeLinecap='round'
      strokeWidth='3'
    />
    <circle cx='124' cy='248' r='6' fill='#fff' stroke='#8b6ed0' strokeWidth='3' />
    <circle cx='400' cy='221' r='6' fill='#fff' stroke='#8b6ed0' strokeWidth='3' />
    <circle className='contact-route-stop' cx='507' cy='224' r='6' fill='#fff' stroke='#e39886' strokeWidth='3' />

    <g className='contact-walker'>
      <ellipse cx='345' cy='258' rx='43' ry='7' fill='#8272b4' opacity='.18' />
      <path className='contact-leg-back' d='m330 202-12 44' fill='none' stroke='#26324a' strokeLinecap='round' strokeWidth='12' />
      <path className='contact-leg-front' d='m367 202 13 44' fill='none' stroke='#26324a' strokeLinecap='round' strokeWidth='12' />
      <path d='m311 250 13 2m39-2 12 2' fill='none' stroke='#26324a' strokeLinecap='round' strokeWidth='8' />
      <path d='M319 151q22-16 43 0l11 54q-27 12-61 0z' fill='#7455c7' />
      <path d='m321 158-21 24m59-24 12 24' fill='none' stroke='#7455c7' strokeLinecap='round' strokeWidth='10' />
      <circle cx='343' cy='122' r='19' fill='#d99770' />
      <path d='M324 121q1-23 23-22 17 2 17 20l-5-7q-13 3-27-5l-5 14z' fill='#293047' />
      <path d='m333 121 4 1m11-1 4 1m-13 11q5-5 10 0' fill='none' stroke='#714b42' strokeLinecap='round' strokeWidth='1.8' />
      <path d='M299 177h-1' stroke='#d99770' strokeLinecap='round' strokeWidth='9' />
      <g className='contact-resume'>
        <path d='m270 158 30-4 6 43-30 4z' fill='#fff' stroke='#d8d0eb' strokeWidth='2' />
        <path d='m277 167 15-2m-14 8 17-2m-16 8 11-1' stroke='#9a88ce' strokeLinecap='round' strokeWidth='2' />
        <path d='m275 201-2 3' stroke='#d99770' strokeLinecap='round' strokeWidth='7' />
      </g>
    </g>

    <g className='contact-no-reply'>
      <rect x='266' y='77' width='104' height='26' rx='13' fill='#fff' />
      <circle cx='281' cy='90' r='5' fill='#e78980' />
      <path d='m279 88 4 4m0-4-4 4' stroke='#fff' strokeLinecap='round' strokeWidth='1.3' />
      <text x='291' y='94' fill='#75545e' fontSize='9' fontWeight='700' letterSpacing='.7'>
        NO REPLY YET
      </text>
    </g>

    <g className='contact-recruiter'>
      <path d='M566 184h34v37h-34z' fill='#d7cdef' />
      <path d='M560 219v19m47-19v19' stroke='#73638f' strokeLinecap='round' strokeWidth='4' />
      <g className='contact-recruiter-head'>
        <path d='M555 154q2-18 18-18 16 1 17 18l-4 8h-27z' fill='#3c354f' />
        <circle cx='571' cy='157' r='15' fill='#bd8166' />
        <path d='M557 154q4-17 19-15 10 1 13 13l-6-4q-12 4-25-2z' fill='#3c354f' />
        <path d='m566 158 3 1m7-1 3 1m-10 7q4-3 8 0' fill='none' stroke='#70483d' strokeLinecap='round' strokeWidth='1.6' />
      </g>
      <path d='M550 175q20-13 40 0l9 37h-58z' fill='#405b70' />
      <path className='contact-recruiter-arm' d='m550 180-20 23m39-24 19 24' fill='none' stroke='#bd8166' strokeLinecap='round' strokeWidth='8' />
      <path d='M487 211h203v13H487z' fill='#78659a' />
      <path d='M500 224v34m176-34v34' stroke='#62517f' strokeLinecap='round' strokeWidth='5' />
      <rect x='592' y='177' width='44' height='31' rx='3' fill='#293047' />
      <path d='M597 181h34v22h-34z' fill='#d9e7f2' />
      <path d='M611 208h7m-12 2h17' stroke='#293047' strokeLinecap='round' strokeWidth='2' />
      <g className='contact-paper-stack'>
        <path d='m510 204 31-4 3 8-31 4z' fill='#fff' stroke='#d8d0eb' />
        <path d='m513 198 30-4 3 8-31 4z' fill='#fff' stroke='#d8d0eb' />
        <path d='m516 192 29-4 3 8-30 4z' fill='#fff' stroke='#d8d0eb' />
        <path d='m521 196 15-2m-14 5 11-2' stroke='#9a88ce' strokeLinecap='round' strokeWidth='1.5' />
      </g>
    </g>

    <g transform='translate(428 110)'>
      <circle cx='25' cy='25' r='23' fill='#fff' opacity='.9' />
      <circle cx='22' cy='22' r='9' fill='none' stroke='#7455c7' strokeWidth='3' />
      <path d='m29 29 8 8' stroke='#7455c7' strokeLinecap='round' strokeWidth='3' />
      <circle className='contact-search-spark' cx='41' cy='8' r='4' fill='#ebaa50' />
    </g>
    <g className='contact-still-hiring'>
      <rect x='527' y='54' width='116' height='27' rx='13.5' fill='#fff' opacity='.95' />
      <circle cx='542' cy='67.5' r='4' fill='#ebaa50' />
      <text x='553' y='71' fill='#514275' fontSize='9' fontWeight='700' letterSpacing='.6'>
        STILL HIRING
      </text>
    </g>
  </svg>
)

const Contact = () => {
  const [isSending, setIsSending] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [form, setForm] = useState({
    fullName: '',
    contact: '',
    email: '',
    message: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setSubmitStatus(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (
      !emailJsConfig.serviceId ||
      !emailJsConfig.templateId ||
      !emailJsConfig.publicKey
    ) {
      setSubmitStatus({
        type: 'error',
        message:
          'Message delivery is not configured yet. Please email sspc2082@gmail.com directly.',
      })
      return
    }

    setIsSending(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: emailJsConfig.serviceId,
          template_id: emailJsConfig.templateId,
          user_id: emailJsConfig.publicKey,
          template_params: {
            to_email: 'sspc2082@gmail.com',
            from_name: form.fullName,
            phone: form.contact,
            reply_to: form.email,
            message: form.message,
          },
        }),
      })

      if (!response.ok) {
        setSubmitStatus({
          type: 'error',
          message:
            'We could not send your message right now. Please try again or email us directly.',
        })
        return
      }

      setForm({ fullName: '', contact: '', email: '', message: '' })
      setSubmitStatus({
        type: 'success',
        message: 'Your message has been sent. Thank you for contacting us!',
      })
    } catch (error) {
      console.error('Unable to send the Contact form through EmailJS.', error)
      setSubmitStatus({
        type: 'error',
        message:
          'We could not send your message right now. Please check your connection and try again.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className='bg-white text-slate-900'>
      <section className='bg-[#faf9ff]'>
        <div className='mx-auto max-w-7xl px-5 py-14 text-center sm:px-8 sm:py-16 lg:px-12'>
          <p className='inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-bold text-violet-700'>
            <FiMail />
            Get in touch
          </p>
          <h1 className='sr-only'>Contact DamakJob</h1>
          <JobSearchAnimation />
          <p className='mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8'>
            Job seekers send applications and wait for a reply. Employers keep
            searching, hoping to find the right person. DamakJob is here to
            bring both sides closer.
          </p>
        </div>
      </section>

      <section className='mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-20'>
        <div>
          <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-700'>
            Contact details
          </p>
          <h2 className='mt-3 text-3xl font-extrabold tracking-tight'>
            We’re here to help.
          </h2>
          <p className='mt-4 max-w-md leading-7 text-slate-600'>
            Talk to us about job opportunities, hiring support, or anything
            else you need to know about DamakJob.
          </p>

          <div className='mt-8 overflow-hidden rounded-[1.75rem] bg-slate-950 p-6 text-white shadow-xl shadow-violet-200/50 sm:p-7'>
            <p className='text-xs font-bold uppercase tracking-[0.18em] text-violet-300'>
              DamakJob contact
            </p>
            <div className='mt-5 divide-y divide-white/10'>
              <div className='flex gap-4 py-5 first:pt-0'>
                <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-violet-200'>
                  <FiMapPin />
                </span>
                <div className='min-w-0'>
                  <h3 className='text-sm font-bold'>Visit us</h3>
                  <p className='mt-1 text-sm leading-6 text-slate-300'>
                    MP72+CQ Damak, Koshi Province
                  </p>
                </div>
              </div>

              <div className='flex gap-4 py-5'>
                <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-violet-200'>
                  <FiPhone />
                </span>
                <div className='min-w-0'>
                  <h3 className='text-sm font-bold'>Call us</h3>
                  <div className='mt-1 flex flex-wrap gap-x-4 gap-y-1'>
                    {contactNumbers.map((number) => (
                      <a
                        key={number}
                        href={`tel:${number}`}
                        className='text-sm text-slate-300 underline decoration-white/25 underline-offset-4 transition hover:text-white'
                      >
                        {number}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href='mailto:sspc2082@gmail.com'
                className='flex items-center gap-4 py-5 pb-0'
              >
                <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-violet-200'>
                  <FiMail />
                </span>
                <span className='min-w-0'>
                  <span className='block text-sm font-bold'>Email us</span>
                  <span className='mt-1 block break-all text-sm text-slate-300'>
                    sspc2082@gmail.com
                  </span>
                </span>
                <FiArrowUpRight className='ml-auto shrink-0 text-violet-200' />
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className='rounded-[1.75rem] border border-violet-100 bg-white p-6 shadow-xl shadow-violet-100/60 sm:p-8'
        >
          <h2 className='text-2xl font-extrabold'>Send us a message</h2>
          <p className='mt-2 text-sm leading-6 text-slate-600'>
            Send your message directly to the DamakJob team.
          </p>

          <div className='mt-6 grid gap-5 sm:grid-cols-2'>
            <label className='text-sm font-semibold text-slate-700'>
              Full name
              <input
                required
                autoComplete='name'
                name='fullName'
                value={form.fullName}
                onChange={handleChange}
                placeholder='Your full name'
                className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100'
              />
            </label>
            <label className='text-sm font-semibold text-slate-700'>
              Contact number
              <input
                required
                autoComplete='tel'
                name='contact'
                type='tel'
                value={form.contact}
                onChange={handleChange}
                placeholder='Your phone number'
                className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100'
              />
            </label>
            <label className='text-sm font-semibold text-slate-700 sm:col-span-2'>
              Email address
              <input
                required
                autoComplete='email'
                name='email'
                type='email'
                value={form.email}
                onChange={handleChange}
                placeholder='you@example.com'
                className='mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100'
              />
            </label>
            <label className='text-sm font-semibold text-slate-700 sm:col-span-2'>
              Message
              <textarea
                required
                name='message'
                rows='5'
                value={form.message}
                onChange={handleChange}
                placeholder='How can we help?'
                className='mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100'
              />
            </label>
          </div>

          {submitStatus && (
            <p
              role={submitStatus.type === 'error' ? 'alert' : 'status'}
              className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                submitStatus.type === 'error'
                  ? 'bg-red-50 text-red-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {submitStatus.message}
            </p>
          )}

          <button
            type='submit'
            disabled={isSending}
            className='mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-700 px-6 py-3.5 font-bold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
          >
            <FiSend />
            {isSending ? 'Sending message…' : 'Send message'}
          </button>
        </form>
      </section>

      <section className='bg-[#faf9ff] py-14 sm:py-16'>
        <div className='mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'>
          <div className='text-center'>
            <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-700'>
              The people behind DamakJob
            </p>
            <h2 className='mt-3 text-3xl font-extrabold tracking-tight'>
              Here to make connections happen.
            </h2>
          </div>

          <div className='mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3'>
            {teamMembers.map((member) => (
              <article
                key={member.name}
                className='flex flex-col items-center rounded-2xl border border-violet-100 bg-white px-5 py-7 text-center shadow-sm'
              >
                <img
                  src={member.photo}
                  alt={`Temporary portrait for ${member.name}`}
                  loading='lazy'
                  className='h-24 w-24 rounded-full object-cover ring-4 ring-violet-100'
                />
                <h3 className='mt-4 text-sm font-bold text-slate-900'>
                  {member.name}
                </h3>
                <p className='mt-1 text-xs text-slate-500'>{member.position}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-label='DamakJob location map' className='w-full'>
        <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-12'>
          <div>
            <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-700'>
              Find us in Damak
            </p>
            <h2 className='mt-1 text-xl font-extrabold'>
              MP72+CQ Damak, Koshi Province
            </h2>
          </div>
          <a
            href='https://www.google.com/maps/search/?api=1&query=MP72%2BCQ%20Damak%2C%20Koshi%20Province'
            target='_blank'
            rel='noreferrer'
            className='hidden shrink-0 items-center gap-2 text-sm font-bold text-violet-700 transition hover:text-violet-900 sm:inline-flex'
          >
            Open in Google Maps
            <FiArrowUpRight />
          </a>
        </div>
        <iframe
          title='Google Map showing MP72+CQ Damak, Koshi Province'
          src='https://maps.google.com/maps?q=MP72%2BCQ%20Damak%2C%20Koshi%20Province&z=15&output=embed'
          className='h-[300px] w-full border-0 sm:h-[380px] lg:h-[460px]'
          loading='lazy'
          referrerPolicy='no-referrer-when-downgrade'
          allowFullScreen
        />
      </section>
    </main>
  )
}

export default Contact
