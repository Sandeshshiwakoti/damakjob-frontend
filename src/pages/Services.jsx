import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiChevronDown,
  FiCoffee,
  FiHeart,
  FiMapPin,
  FiPhone,
  FiSearch,
  FiShoppingBag,
  FiTruck,
  FiUsers,
  FiX,
} from 'react-icons/fi'

const categories = [
  {
    id: 'education',
    name: 'Educational Institutes',
    description: 'Schools, colleges, tuition and training centers',
    keywords: 'school college education tuition training institute',
    icon: FiBookOpen,
    businesses: [
      {
        name: 'Sarvodaya English Boarding School',
        address: 'Damak 5, Damak, Koshi Province',
        phone: '985-2683937',
        website: 'http://www.sarvodayadamak.edu.np/',
      },
      {
        name: 'Jhapa Model Higher Secondary School',
        address: 'MM5V+M2W, जेसिस मार्ग, दमक, कोशी प्रदेश',
        phone: '023-580830',
      },
      {
        name: 'Suryodaya Boarding School',
        address: 'Damak 5, Damak, Koshi Province',
        phone: '023-582792',
      },
      {
        name: 'Global Educational Academy',
        address: '11 Thana Road, Damak, Koshi Province',
        phone: '023-571281',
      },
      {
        name: 'Shikhar Jyoti English School',
        address: 'MM4W+XJM, Damak, Koshi Province',
        phone: '023-580204',
      },
      {
        name: 'Chula Chuli English Boarding School',
        address: 'MPC3+P8G, Damak, Koshi Province',
        phone: '023-570144',
      },
      {
        name: 'Siddhartha Boarding Secondary School',
        address: 'MP74+J68, Ward No. 7, Damak, Koshi Province',
        phone: '023-570142',
      },
      {
        name: 'Himalaya Secondary School',
        address: 'Damak 2, Damak, Koshi Province',
        phone: '023-580286',
        website: 'https://www.himalayadmk.edu.np/',
      },
      {
        name: 'Model Campus Damak',
        address: 'MM8Q+325, New Amda Road, Damak',
        phone: '023-580655',
        website: 'http://www.modelcampusdamak.edu.np/',
      },
      {
        name: 'Shree Saraswati Higher Secondary School',
        address: 'MM5Q+8RW, जेसिस मार्ग, दमक',
        phone: '023-580620',
        website: 'http://www.saraswatidamak.edu.np/',
      },
      {
        name: 'Damak Multiple Campus',
        address: 'Subidar Dambar Bahadur Marg, Damak',
        phone: '023-580132',
        website: 'http://damakcampus.edu.np/',
      },
      {
        name: 'Aastha College',
        address: 'MM8F+67X, Damak',
        phone: '023-573549',
      },
      {
        name: 'Pearl Academy',
        address: 'MMCG+2C2, Damak',
        phone: '984-2629304',
      },
      {
        name: 'Mechi Secondary Boarding School',
        address: 'MM9X+CGH, Damak',
      },
      {
        name: 'Him Jyoti English Boarding School',
        address: 'Damak 9, Damak, Koshi Province',
        phone: '023-581525',
      },
    ],
  },
  {
    id: 'food',
    name: 'Restaurants, Cafes & Hotels',
    description: 'Places to eat, stay and meet',
    keywords: 'restaurant cafe hotel food',
    icon: FiCoffee,
    businesses: [
      {
        name: 'Raffae Restaurant & Lounge',
        address: '6 Shankhardhar Chowk, Damak',
        phone: '982-4976165',
        kind: 'Restaurant',
      },
      {
        name: 'Yawa Restaurant',
        address: '8 Damak, Damak, Koshi Province 57217',
        phone: '023-570010',
        kind: 'Restaurant',
      },
      {
        name: 'Shrestha Macha Fry',
        address: 'MM6W+5HX, Mahendra Rajmarg, Damak, Koshi Province 57217',
        phone: '984-9147190',
        kind: 'Restaurant',
      },
      {
        name: 'Mamaghar resturnt',
        address: 'MM6X+C2R, Baldangi Road, Damak, Koshi Province 57217',
        phone: '981-8845915',
        kind: 'Restaurant',
      },
      {
        name: 'Bella Cafe & Restaurant',
        address: 'MM6V+WJH, Damak, Koshi Province 57217',
        kind: 'Cafe & Restaurant',
      },
      {
        name: 'Broad Way Cafe And Lounge',
        address: 'MM7V+F34, Pashupati Oil Road, Damak',
        kind: 'Cafe & Lounge',
      },
      {
        name: 'Wawang restaurant',
        address: 'MM7X+VMF, Damak',
        kind: 'Restaurant',
      },
      {
        name: 'Hidden Cafe',
        address: 'Falgunanda Chowk, Himabi Road, Damak',
        kind: 'Cafe',
      },
      {
        name: 'Hotel Bella Cafe & Restaurant',
        address: 'Mangaldeep Marga, Damak',
        kind: 'Hotel & Restaurant',
      },
      {
        name: 'Kawadi Cafe & Restro',
        address: 'MP62+786, Thana Road, Damak',
        kind: 'Cafe & Restaurant',
      },
      {
        name: 'Dakini Restaurant',
        address: 'Damak-Dhukurpani Road',
        kind: 'Restaurant',
      },
      {
        name: 'Ratuwa Hotel',
        address: 'Damak, Koshi Province 57217',
        phone: '970-0059049',
        website: 'https://ratuwahotel.com/',
        kind: 'Hotel',
      },
      {
        name: 'River View Heritage Resort Pvt. Ltd.',
        address: 'MP35+4RR, Lakhanpur, Koshi Province 57217',
        phone: '976-2634661',
        website: 'https://riverviewheritageresort.com/',
        kind: 'Hotel & Restaurant',
      },
      {
        name: 'Nepalirika Hotel',
        address: 'Bhrikuti Chowk, Damak, Koshi Province 57217',
        phone: '980-2761003',
        website: 'https://nepalirika.com/',
        kind: 'Hotel',
      },
      {
        name: 'Hotel Swargalok',
        address: 'MM6V+VGX, Mangaldeep Marga, Damak, Koshi Province 57217',
        kind: 'Hotel',
      },
    ],
  },
  {
    id: 'health',
    name: 'Health & Wellness',
    description: 'Hospitals, clinics, pharmacies and wellness services',
    keywords: 'health hospital clinic pharmacy wellness',
    icon: FiHeart,
    businesses: [],
  },
  {
    id: 'shops',
    name: 'Shops & Retail',
    description: 'Local stores, markets and shopping services',
    keywords: 'shop retail store market shopping',
    icon: FiShoppingBag,
    businesses: [
      {
        name: 'Amrit Store Damak',
        address: 'MM6X+H38, Beldangi Road, Damak',
        phone: '970-9179467',
        kind: 'Music store',
      },
      {
        name: 'Ultima lifestyle Damak',
        address: 'MM6X+J3P, Beldangi Road, Damak',
        phone: '971-6001300',
        kind: 'Shop',
      },
      {
        name: 'Apple Store Damak',
        address: 'Near Gorkha Department, Mahendra Rajmarg, Damak',
        phone: '970-5079555',
        kind: 'Electronics store',
      },
      {
        name: 'Gorakha Department Store',
        address: 'MM6V+4CP, Damak',
        phone: '023-586068',
        kind: 'Department store',
      },
      {
        name: 'Damak Mall',
        address: 'MM6X+H36, Baldangi Road, Damak',
        phone: '023-570152',
        kind: 'Shopping mall',
      },
      {
        name: 'Bhatbhateni Supermarket Damak',
        address: 'MM6G+CCR, Damak',
        phone: '023-578160',
        kind: 'Supermarket',
      },
      {
        name: 'Namuna Market',
        address: 'MP83+672, Damak',
        kind: 'Market',
      },
      {
        name: 'Fashion frenzy (damak)',
        address: 'MM5X+Q6C, Damak',
        phone: '976-1046018',
        kind: 'Clothing store',
      },
      {
        name: 'Techno Savvys',
        address: 'Colony Gate, Jaycees Chowk, Ward 6, Damak',
        phone: '985-2676628',
        website: 'http://www.technosavvys.com.np/',
        kind: 'Computer accessories store',
      },
    ],
  },
  {
    id: 'professional',
    name: 'Professional & Business Services',
    description: 'Agencies, consultants and local service providers',
    keywords: 'business professional consultant agency service',
    icon: FiBriefcase,
    businesses: [
      {
        name: 'Business Pasal',
        address: 'Jaycees Chowk, Ward No. 6, Damak',
        phone: '985-1232829',
        kind: 'Business management consultant',
      },
      {
        name: 'Nembang Digital',
        address: 'Damak 5, Damak',
        phone: '980-7351683',
        website: 'http://www.nembangdigital.com/',
        kind: 'Marketing agency',
      },
      {
        name: 'Bookkeepers Nepal, Damak Branch',
        address: 'MM5V+34X, जेसिस मार्ग, दमक',
        phone: '980-3890902',
        kind: 'Accounting firm',
      },
      {
        name: 'Samir Sangroula and Associates, Chartered Accountants',
        address: 'Damak 5, Damak',
        phone: '985-2658444',
        kind: 'Auditor',
      },
      {
        name: 'Shabim Group & Chain Lion Mechi',
        address: 'MM6X+7X9, Thana Road, Damak',
        phone: '986-3622403',
        kind: 'Business management consultant',
      },
      {
        name: 'Expert Education and Visa Services, Damak, Jhapa',
        address: 'MM6V+2QM, Damak',
        phone: '023-577877',
        website: 'http://experteducation.com.np/',
        kind: 'Educational consultant',
      },
    ],
  },
  {
    id: 'finance',
    name: 'Finance & Insurance',
    description: 'Banks, cooperatives, finance and insurance offices',
    keywords: 'finance bank cooperative insurance',
    icon: FiUsers,
    businesses: [
      {
        name: 'Nepal Bank Ltd. Damak Branch',
        address: 'Khem Bhattarai Residence, 11 Thana Road, Damak',
        phone: '023-580106',
        kind: 'Bank',
      },
      {
        name: 'Sanima Bank Ltd. Damak Branch',
        address: 'MM5X+Q57, Damak',
        phone: '01-5970233',
        kind: 'Bank',
      },
      {
        name: 'Nepal SBI Bank Ltd. Damak Branch',
        address: 'MM6W+FW2, Baldangi Road, Damak',
        phone: '023-585415',
        kind: 'Bank',
      },
      {
        name: 'Siddhartha Bank Limited Damak Branch',
        address: 'Ward No. 13, Damak',
        phone: '023-585127',
        kind: 'Bank',
      },
      {
        name: 'NMB Bank Limited',
        address: 'MM6V+4GM, Damak',
        phone: '023-582801',
        kind: 'Bank',
      },
      {
        name: 'NIC Asia Bank, Campus Mode Branch',
        address: 'MM6P+993, Damak',
        kind: 'Bank',
      },
      {
        name: 'Nabil Bank Limited',
        address: 'MM6X+MWV, Furniture Line, Damak',
        phone: '023-585190',
        website: 'http://www.nabilbank.com/',
        kind: 'Bank',
      },
      {
        name: 'Nepal Life Insurance Company Limited',
        address: 'MM5W+666, Unnamed Road, Damak',
        phone: '023-576021',
        website: 'http://www.nepallife.com.np/',
        kind: 'Insurance company',
      },
      {
        name: 'Life Insurance Corporation Nepal Ltd',
        address: 'MM6W+RX7, Damak',
        phone: '023-570915',
        kind: 'Insurance agency',
      },
      {
        name: 'Reliance Life Insurance Ltd.- Damak Branch',
        address: 'Damak 13 Taxi Stand, Damak',
        kind: 'Life insurance agency',
      },
      {
        name: 'Shikhar Insurance Company Ltd., Damak Branch',
        address: 'MM6V+3P4, Mahendra Highway, Damak',
        phone: '023-574634',
        kind: 'Insurance company',
      },
      {
        name: 'Himalayan Everest Insurance, Damak',
        address: 'Gadatantra Chowk, Damak',
        phone: '023-574982',
        website: 'http://www.hei.com.np/',
        kind: 'Insurance company',
      },
      {
        name: 'NLG Insurance Company Limited Damak Branch',
        address: 'MM5X+M48, Damak',
        phone: '023-575404',
        website: 'http://www.nlgi.com.np/',
        kind: 'Insurance agency',
      },
      {
        name: 'IME Life Insurance Co. Ltd. Damak Branch',
        address: 'MM5X+RJ8, Mahendra Highway, Damak',
        phone: '023-571109',
        kind: 'Insurance company',
      },
    ],
  },
  {
    id: 'transport',
    name: 'Transport & Automotive',
    description: 'Travel, vehicle sales, repair and transport services',
    keywords: 'transport travel automotive vehicle repair',
    icon: FiTruck,
    businesses: [
      {
        name: 'Rental car for rent',
        address: 'Damak city, Damak',
        phone: '970-0490986',
        kind: 'Taxi service',
      },
      {
        name: 'Damak taxi',
        address: 'Damak, Koshi Province',
        phone: '985-2670815',
        kind: 'Transportation service',
      },
      {
        name: 'THAPA NEWAS JHAPA ROAD CARRIERS PVT. LTD.',
        address: 'MP52+WMV, Dil Bahadur Marga, Damak',
        phone: '023-582403',
        kind: 'Transportation service',
      },
      {
        name: 'Damak vehicle service',
        address: 'Damak, Koshi Province',
        phone: '985-2625110',
        kind: 'Car rental agency',
      },
      {
        name: 'Damak Car Rental Scorpio',
        address: 'Damak, Koshi Province',
        phone: '981-6999461',
        kind: 'Taxi service',
      },
      {
        name: 'Purba Mechi Bus Byawasayi Pvt. Ltd',
        address: 'Damak Bus Park, Counter No. 2, Damak',
        phone: '980-2670522',
        kind: 'Bus tour agency',
      },
      {
        name: 'Prince motorcycle and auto workshop',
        address: 'MM6G+HX9, Mahendra Highway, Damak',
        phone: '980-4873484',
        kind: 'Motorcycle repair shop',
      },
      {
        name: 'Siddhakali Motorcycle Garage',
        address: 'Damak 8, Damak',
        phone: '980-6014446',
        kind: 'Motorcycle repair shop',
      },
      {
        name: 'Yamaha Damak',
        address: 'Bargashi, near Sagarmatha Petrol Pump, Damak',
        phone: '023-570764',
        website: 'https://www.maw2wheelers.com/',
        kind: 'Motorcycle dealer',
      },
      {
        name: 'Madina motorcycle workshop and garage',
        address: 'MP62+957, Damak',
        phone: '984-2770406',
        kind: 'Mechanic',
      },
    ],
  },
]

const Services = () => {
  const [search, setSearch] = useState('')
  const [openCategory, setOpenCategory] = useState(null)

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return categories
    return categories.filter(({ name, description, keywords, businesses }) =>
      `${name} ${description} ${keywords} ${businesses.map(({ name: businessName, address }) => `${businessName} ${address}`).join(' ')}`
        .toLowerCase()
        .includes(query),
    )
  }, [search])

  return (
    <main className='min-h-[70vh] bg-slate-50'>
      <section className='bg-gradient-to-br from-violet-950 via-violet-900 to-indigo-900 text-white'>
        <div className='mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12'>
          <p className='text-sm font-bold uppercase tracking-[0.18em] text-violet-200'>
            Discover Damak
          </p>
          <div className='mt-4 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end'>
            <div>
              <h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>
                Damak Business Hub
              </h1>
              <p className='mt-5 max-w-2xl text-lg leading-8 text-violet-100'>
                Browse Damak businesses with publicly listed addresses and
                phone numbers. Contact-person names are shown when publicly
                available.
              </p>
            </div>
            <label className='relative block'>
              <span className='sr-only'>Search business categories</span>
              <FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400' />
              <input
                type='search'
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder='Search categories'
                className='w-full rounded-2xl border border-white/20 bg-white px-12 py-4 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-violet-300/50'
              />
              {search && (
                <button
                  type='button'
                  onClick={() => setSearch('')}
                  aria-label='Clear search'
                  className='absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-500 hover:bg-slate-100'
                >
                  <FiX />
                </button>
              )}
            </label>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16'>
        <div className='mb-7 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <h2 className='text-2xl font-extrabold text-slate-950'>Browse categories</h2>
            <p className='mt-2 text-sm text-slate-600'>
              Listings are transcribed from public Google Maps profiles. Maps
              shows a limited set of search results, so this is not yet a
              complete register of every Damak business. Details can change;
              contact names are included only when publicly listed.
            </p>
          </div>
          <span className='rounded-full bg-violet-100 px-3 py-1.5 text-sm font-semibold text-violet-800'>
            {filteredCategories.length} categories
          </span>
        </div>

        <div className='space-y-3'>
          {filteredCategories.map((category) => {
            const Icon = category.icon
            const isOpen = openCategory === category.id
            return (
              <article
                key={category.id}
                className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-violet-200 hover:shadow-md'
              >
                <button
                  type='button'
                  aria-expanded={isOpen}
                  aria-controls={`business-category-${category.id}`}
                  onClick={() => setOpenCategory(isOpen ? null : category.id)}
                  className='flex w-full items-center gap-4 p-5 text-left sm:p-6'
                >
                  <span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xl text-violet-700'>
                    <Icon aria-hidden='true' />
                  </span>
                  <span className='min-w-0 flex-1'>
                    <span className='block font-bold text-slate-900'>{category.name}</span>
                    <span className='mt-1 block text-sm text-slate-500'>
                      {category.description}
                    </span>
                  </span>
                  <span className='rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600'>
                    {category.businesses.length} listings
                  </span>
                  <FiChevronDown
                    aria-hidden='true'
                    className={`shrink-0 text-xl text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`business-category-${category.id}`}
                    className='border-t border-slate-100 bg-slate-50 px-5 py-6 sm:px-6'
                  >
                    {category.businesses.length > 0 ? (
                      <div className='grid gap-4 md:grid-cols-2'>
                        {category.businesses.map((business) => {
                          const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name}, Damak, Nepal`)}`

                          return (
                            <article
                              key={business.name}
                              className='rounded-xl border border-slate-200 bg-white p-5'
                            >
                              <div className='flex flex-wrap items-start justify-between gap-2'>
                                <h3 className='font-bold text-slate-900'>
                                  {business.name}
                                </h3>
                                {business.kind && (
                                  <span className='rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700'>
                                    {business.kind}
                                  </span>
                                )}
                              </div>
                              <dl className='mt-4 space-y-3 text-sm'>
                                <div className='flex gap-2 text-slate-600'>
                                  <dt className='flex shrink-0 items-center gap-2 font-semibold text-slate-800'>
                                    <FiMapPin aria-hidden='true' />
                                    Address
                                  </dt>
                                  <dd>{business.address}</dd>
                                </div>
                                <div className='flex gap-2 text-slate-600'>
                                  <dt className='flex shrink-0 items-center gap-2 font-semibold text-slate-800'>
                                    <FiPhone aria-hidden='true' />
                                    Phone
                                  </dt>
                                  <dd>
                                    {business.phone ? (
                                      <a
                                        href={`tel:${business.phone.replace(/\D/g, '')}`}
                                        className='font-semibold text-violet-700 hover:text-violet-900'
                                      >
                                        {business.phone}
                                      </a>
                                    ) : (
                                      'Not listed on Google Maps'
                                    )}
                                  </dd>
                                </div>
                                <div className='flex gap-2 text-slate-600'>
                                  <dt className='shrink-0 font-semibold text-slate-800'>
                                    Main contact
                                  </dt>
                                  <dd>Not listed publicly</dd>
                                </div>
                                {business.website && (
                                  <div className='flex gap-2 text-slate-600'>
                                    <dt className='shrink-0 font-semibold text-slate-800'>
                                      Website
                                    </dt>
                                    <dd>
                                      <a
                                        href={business.website}
                                        target='_blank'
                                        rel='noreferrer'
                                        className='break-all font-semibold text-violet-700 hover:text-violet-900'
                                      >
                                        {business.website.replace(/^https?:\/\//, '')}
                                      </a>
                                    </dd>
                                  </div>
                                )}
                              </dl>
                              <a
                                href={mapsUrl}
                                target='_blank'
                                rel='noreferrer'
                                className='mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-violet-700'
                              >
                                Google Maps listing
                                <FiArrowUpRight aria-hidden='true' />
                              </a>
                            </article>
                          )
                        })}
                      </div>
                    ) : (
                      <div className='rounded-xl border border-dashed border-slate-300 bg-white p-5'>
                        <p className='font-semibold text-slate-900'>
                          Listings haven’t been added to this category yet.
                        </p>
                        <p className='mt-2 text-sm text-slate-600'>
                          Know a local business in this category? Send us its
                          public contact details and we’ll add it.
                        </p>
                      </div>
                    )}
                    <p className='mt-4 text-sm text-slate-600'>
                      Know a business to add?{' '}
                      <Link
                        to='/contact'
                        className='font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 hover:text-violet-900'
                      >
                        Send us the details
                      </Link>
                      .
                    </p>
                  </div>
                )}
              </article>
            )
          })}
          {filteredCategories.length === 0 && (
            <div className='rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center'>
              <p className='font-semibold text-slate-900'>No matching categories</p>
              <p className='mt-2 text-sm text-slate-600'>
                Try a different search, such as “school”, “food” or “health”.
              </p>
            </div>
          )}
        </div>

        <div className='mt-10 rounded-2xl bg-violet-900 p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8'>
          <div>
            <h2 className='text-xl font-bold'>Own or know a Damak business?</h2>
            <p className='mt-2 text-sm leading-6 text-violet-100'>
              Help us make this directory useful with accurate, up-to-date contact details.
            </p>
          </div>
          <Link
            to='/contact'
            className='mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-violet-900 transition hover:bg-violet-100 sm:mt-0'
          >
            Suggest a business
            <FiArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Services
