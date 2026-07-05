import { useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'Events', id: 'events' },
  { label: 'NGOs', id: 'ngos' },
  { label: 'Marketplace', id: 'marketplace' },
  { label: 'Sponsors', id: 'sponsors' },
  { label: 'Leaderboards', id: 'leaderboards' },
];

const EVENTS = [
  {
    id: 'paws',
    title: 'Kennel Care & Dog Walking Morning',
    ngo: 'Harbour Paws Rescue',
    type: 'Animal shelter',
    date: 'Sat, 19 July 2026',
    time: '9:00 AM - 12:00 PM',
    location: 'Sai Kung Animal Shelter',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sai+Kung+Hong+Kong',
    whatsappUrl: 'https://wa.me/85200000000',
    points: 3,
    capacity: 18,
    limit: 30,
    color: 'from-blue-300 to-blue-600',
    icon: '🐾',
    bannerImage: '/event-banner-paws.png',
  },
  {
    id: 'ocean',
    title: 'Big Wave Bay Ocean Cleanup',
    ngo: 'Clean Oceans Hong Kong',
    type: 'Beach cleanup',
    date: 'Sun, 20 July 2026',
    time: '8:30 AM - 11:30 AM',
    location: 'Big Wave Bay Beach',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Big+Wave+Bay+Beach+Hong+Kong',
    whatsappUrl: 'https://wa.me/85200000000',
    points: 3,
    capacity: 24,
    limit: 30,
    color: 'from-blue-500 to-blue-800',
    icon: '🌊',
    bannerImage: '/event-banner-ocean.png',
  },
  {
    id: 'food',
    title: 'Community Meal Prep & Distribution',
    ngo: 'Kind Kitchen HK',
    type: 'Food kitchen',
    date: 'Sat, 26 July 2026',
    time: '10:00 AM - 2:00 PM',
    location: 'Sham Shui Po Community Kitchen',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sham+Shui+Po+Hong+Kong',
    whatsappUrl: 'https://wa.me/85200000000',
    points: 4,
    capacity: 12,
    limit: 30,
    color: 'from-sky-300 to-cyan-700',
    icon: '🍲',
    bannerImage: '/event-banner-food.png',
  },
];

const NGOS = [
  {
    name: 'Harbour Paws Rescue',
    category: 'Animal shelter',
    description:
      'A verified animal welfare organisation helping abandoned pets through shelter care, adoption support, feeding shifts, and dog walking volunteer programmes.',
    color: 'from-blue-200 via-blue-400 to-blue-700',
    icon: '🐕',
    impact: 'Rescued 240+ animals and hosted 68 adoption days across Sai Kung and Kowloon.',
    details:
      'Volunteers help with dog walking, kennel cleaning, feeding routines, enrichment play, adoption events, and social content that helps animals find homes.',
    coverPhoto: '/harbour-paws-1.png',
    photos: [
      {
        src: '/harbour-paws-1.png',
        alt: 'Volunteers caring for dogs at Harbour Paws adoption and rehoming centre',
      },
      {
        src: '/harbour-paws-2.png',
        alt: 'Adoption support area with volunteers, shelter care, and dog walking activities',
      },
      {
        src: '/harbour-paws-3.png',
        alt: 'Harbour Paws volunteers walking and socializing rescue dogs at the shelter',
      },
      {
        src: '/harbour-paws-4.png',
        alt: 'Volunteer-led rescue dog care and adoption support around kennel grounds',
      },
    ],
  },
  {
    name: 'Clean Oceans Hong Kong',
    category: 'Ocean cleanup',
    description:
      'A coastal action group dedicated to removing marine waste from Hong Kong beaches, tracking debris data, and educating communities on ocean protection.',
    color: 'from-cyan-200 via-blue-500 to-blue-800',
    icon: '🪸',
    impact: 'Removed 11,800 kg of waste from Hong Kong shorelines with verified community cleanups.',
    details:
      'Volunteers join beach sweeps, sort collected waste, record plastic data, and help educate first-time participants about ocean pollution.',
    coverPhoto: '/clean-ocean-1.png',
    photos: [
      {
        src: '/clean-ocean-1.png',
        alt: 'Volunteers removing marine waste from a floating collection zone',
      },
      {
        src: '/clean-ocean-2.png',
        alt: 'Large community shoreline cleanup with support boats and sorting teams',
      },
      {
        src: '/clean-ocean-3.png',
        alt: 'Volunteers gathering plastic and debris across a rocky beach',
      },
      {
        src: '/clean-ocean-4.png',
        alt: 'Evening coastal cleanup with collected waste loaded onto a support boat',
      },
    ],
  },
  {
    name: 'Kind Kitchen HK',
    category: 'Food kitchen & distributor',
    description:
      'A community kitchen preparing meals, rescuing surplus food, and distributing essential supplies to families, elderly residents, and people in need.',
    color: 'from-sky-200 via-cyan-500 to-blue-700',
    icon: '🥬',
    impact: 'Prepared 32,000+ meals and redistributed surplus ingredients to vulnerable communities.',
    details:
      'Volunteers support meal prep, packing, delivery routes, pantry sorting, and friendly check-ins with elderly residents and families.',
    coverPhoto: '/kind-kitchen-1.png',
    photos: [
      {
        src: '/kind-kitchen-1.png',
        alt: 'Kind Kitchen volunteers preparing rescued food and packing essential supplies',
      },
      {
        src: '/kind-kitchen-2.png',
        alt: 'Community volunteers organizing meal prep and food rescue distribution',
      },
      {
        src: '/kind-kitchen-3.png',
        alt: 'Food rescue sorting station with volunteers packing support boxes',
      },
      {
        src: '/kind-kitchen-4.png',
        alt: 'Kind Kitchen team handling meal pickup and pantry support operations',
      },
    ],
  },
];

const VOUCHERS = [
  {
    sponsor: 'Fineprint',
    voucher: 'Coffee Voucher',
    cost: 2,
    description: 'Redeem one handcrafted coffee after a morning of volunteering.',
    color: 'from-white to-blue-50',
    border: 'border-blue-100',
  },
  {
    sponsor: 'Patagonia HK',
    voucher: 'Collaboration T-Shirt',
    cost: 50,
    description: 'Limited The Ripple Effect x Patagonia HK volunteer tee.',
    color: 'from-blue-50 to-cyan-100',
    border: 'border-blue-100',
  },
  {
    sponsor: 'Slowood',
    voucher: 'HK$50 Sustainable Shopping Voucher',
    cost: 25,
    description: 'Spend points on zero-waste home goods and pantry staples.',
    color: 'from-white to-sky-100',
    border: 'border-blue-100',
  },
];

const ALL_TIME_MEMBERS = [
  ['Maya Chen', 428],
  ['Jason Wong', 392],
  ['Priya Shah', 351],
  ['Alex Lau', 330],
  ['Sofia Leung', 298],
  ['Marcus Ng', 276],
  ['Ella Ho', 241],
  ['Ryan Chan', 220],
  ['Aisha Malik', 205],
  ['Tommy Yip', 188],
];

const MONTHLY_MEMBERS = [
  ['Nicole Tang', 64],
  ['Sam Hui', 58],
  ['Mei Lin', 53],
  ['Daniel Yu', 49],
  ['Hannah Lee', 45],
  ['Arjun Patel', 42],
  ['Chloe Mak', 39],
  ['Ben Cheung', 36],
  ['Grace Lam', 34],
  ['Owen Tsang', 31],
];

const SPONSOR_LEADERS = [
  ['Fineprint', 1240],
  ['Patagonia HK', 890],
  ['Slowood', 760],
  ['Plant Sifu', 520],
  ['Lululemon HK', 410],
];

const SPONSOR_BENEFITS = [
  {
    title: 'Free marketing',
    copy: 'Get exposure to thousands of active volunteers discovering rewards every week.',
    icon: '📣',
    iconImage: '/sponsor-benefit-marketing.png',
  },
  {
    title: 'Direct results',
    copy: 'Track redemptions and repeat visits so you can measure real customer outcomes.',
    icon: '📈',
    iconImage: '/sponsor-benefit-results.png',
  },
  {
    title: 'Community goodwill',
    copy: 'Align your brand with trusted NGOs and visible impact across Hong Kong.',
    icon: '🤝',
    iconImage: '/sponsor-benefit-goodwill.png',
  },
  {
    title: 'Done-for-you promotion',
    copy: 'We provide ready-to-post social content, banners, and campaign photos featuring your logo so your sponsorship turns into visible brand growth fast.',
    icon: '⚡',
    iconImage: '/sponsor-benefit-content.png',
  },
];

const SPONSOR_STEPS = [
  {
    title: 'Sign up',
    copy: 'Quick business registration to join the sponsor network.',
  },
  {
    title: 'Create offers',
    copy: 'Upload vouchers, merchandise, or experiences volunteers can redeem.',
  },
  {
    title: 'Go live',
    copy: 'Your rewards appear in the marketplace for verified volunteers.',
  },
  {
    title: 'Track and amplify',
    copy: 'Monitor performance and use our marketing kit to share your impact.',
  },
];

const LOCAL_SPONSORS = [
  {
    name: 'Neighborhood Cafe',
    quote: 'Volunteer redemptions turned into weekday repeat customers within the first month.',
    style: 'from-emerald-50 to-teal-100',
  },
  {
    name: 'Harbour Fitness Studio',
    quote: 'Our sponsor offer filled beginner classes and introduced us to a purpose-driven community.',
    style: 'from-sky-50 to-blue-100',
  },
  {
    name: 'Sai Kung Eco Shop',
    quote: 'The partnership boosted in-store visits while strengthening our local sustainability mission.',
    style: 'from-cyan-50 to-blue-100',
  },
];

const VOLUNTEER_NAMES = [
  'Maya Chen',
  'Sam Wong',
  'Priya Shah',
  'Alex Lau',
  'Nicole Tang',
  'Jason Ho',
];

const ECOSYSTEM_PARTICIPANTS = [
  {
    title: 'People who want to help',
    icon: '🙋',
    note: 'Find meaningful local events, show up, and turn time into Drops.',
    benefit: 'Feel seen, build an impact record, and redeem little thank-you rewards.',
  },
  {
    title: 'Trusted NGOs',
    icon: '🤝',
    note: 'Post verified opportunities and confirm who attended after each event.',
    benefit: 'Spend less time recruiting and more time doing the work.',
  },
  {
    title: 'Purposeful sponsors',
    icon: '🏢',
    note: 'Offer vouchers, products, or funding that reward real volunteer time.',
    benefit: 'Support good work while receiving clear impact stories and metrics.',
  },
];

const ECOSYSTEM_FLOW = [
  'Choose a cause',
  'Join an event',
  'Get verified',
  'Earn Drops',
  'Redeem rewards',
];

const HOW_IT_WORKS_STEPS = [
  {
    title: 'Find a verified cause',
    number: '1',
    copy: 'Browse trusted NGO events across animal care, ocean cleanup, food relief, and more.',
    mockup: ['Harbour Paws Rescue', 'Clean Oceans HK', 'Kind Kitchen HK'],
    icon: '🔎',
    slideImage: '/how-it-works-find.png',
  },
  {
    title: 'Show up and get verified',
    number: '2',
    copy: 'Join the event, volunteer your time, and let the NGO confirm your attendance.',
    mockup: ['Checked in', '3 hours served', 'Verified by NGO'],
    icon: '✅',
    slideImage: '/how-it-works-verified.png',
  },
  {
    title: 'Earn Drops and redeem',
    number: '3',
    copy: 'Every verified hour becomes 1 Drop you can spend on sponsor rewards.',
    mockup: ['+3 Drops', 'Fineprint coffee', 'Patagonia reward'],
    icon: '🎁',
    slideImage: '/how-it-works-redeem.png',
  },
];

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: 'smooth' });
}

function RippleLogo() {
  return (
    <div className="ripple-logo flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 shadow-sm ring-1 ring-blue-500/30">
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <path
          className="ripple-logo-pebble"
          d="M24 24.7c2.9-.5 4.7-2 4.4-3.8-.3-1.7-2.6-2.7-5.2-2.2-2.9.5-4.7 2.1-4.3 3.8.3 1.7 2.5 2.7 5.1 2.2Z"
          fill="white"
        />
        <path
          className="ripple-logo-ring ripple-logo-ring-1"
          d="M15.2 18.4c4.6-5.2 14.8-5.6 18.8-.8 3.3 4 1.8 9.2-3.1 11.8-5.5 2.9-14.7 1.6-18-3.1-1.8-2.6-1.1-5.4 2.3-7.9Z"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          className="ripple-logo-ring ripple-logo-ring-2"
          d="M9.2 15.1C17.5 5.5 34.8 6.8 40 16.5c3.8 7.1-.9 15.5-10.8 18.2-9.8 2.6-20.8-1.4-23.1-8.7-1-3.4 0-7.1 3.1-10.9Z"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.42"
        />
        <path
          className="ripple-logo-ring ripple-logo-ring-3"
          d="M5.9 24.4c.5 9.3 11 16.4 23 14.5 10.9-1.7 17.8-10.1 14.1-18.3"
          stroke="white"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.3"
        />
      </svg>
    </div>
  );
}

function EventCard({ event }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm shadow-blue-950/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
      {event.bannerImage ? (
        <img
          src={event.bannerImage}
          alt={`${event.title} event banner`}
          className="h-44 w-full object-cover object-top"
          loading="lazy"
        />
      ) : (
        <div className={`flex h-44 items-end bg-gradient-to-br ${event.color} p-6 text-white`}>
          <div>
            <span className="text-5xl">{event.icon}</span>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-white/80">{event.type}</p>
          </div>
        </div>
      )}
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{event.ngo}</p>
        <h3 className="mt-2 text-xl font-black tracking-tight text-blue-950">{event.title}</h3>
        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <p>📅 {event.date}</p>
          <p>⏰ {event.time}</p>
          <p>📍 {event.location}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={event.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 transition hover:bg-blue-100"
          >
            🗺️ Google Map
          </a>
          <a
            href={event.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100"
          >
            WhatsApp Group
          </a>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-blue-100 pt-5">
          <span className="rounded-full bg-blue-700 px-3 py-1 text-sm font-bold text-white">
            +{event.points} points
          </span>
          <span className="text-sm font-semibold text-slate-500">
            {event.capacity}/{event.limit} capacity
          </span>
        </div>
      </div>
    </article>
  );
}

function LeaderboardTable({ title, subtitle, rows }) {
  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5">
      <h3 className="text-xl font-black text-blue-950">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      <div className="mt-5 space-y-2">
        {rows.map(([name, points], index) => (
          <div key={name} className="flex items-center gap-3 rounded-2xl bg-blue-50/70 p-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
                index === 0
                  ? 'bg-blue-700 text-white'
                  : index === 1
                    ? 'bg-blue-200 text-blue-900'
                    : index === 2
                      ? 'bg-cyan-100 text-cyan-900'
                      : 'bg-white text-blue-800 ring-1 ring-blue-100'
              }`}
            >
              #{index + 1}
            </span>
            <span className="min-w-0 flex-1 font-semibold text-slate-800">{name}</span>
          <span className="font-black text-blue-700">{points.toLocaleString()} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [ripples, setRipples] = useState([]);
  const [explanationRipples, setExplanationRipples] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [expandedNgo, setExpandedNgo] = useState(null);
  const [volunteerProfile, setVolunteerProfile] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [coffeeVoucher, setCoffeeVoucher] = useState(null);
  const [sponsorForm, setSponsorForm] = useState({
    businessName: '',
    contactPerson: '',
    email: '',
    rewardType: 'Voucher',
  });
  const lastRippleAt = useRef(0);
  const lastExplanationRippleAt = useRef(0);
  const currentStep = HOW_IT_WORKS_STEPS[activeStep];

  const createPointerRipple = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = 90 + Math.round(Math.random() * 110);
    const height = width * (0.55 + Math.random() * 0.65);
    return {
      id: `${event.timeStamp}-${event.clientX}-${event.clientY}`,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      width,
      height,
      borderRadius: `${38 + Math.round(Math.random() * 28)}% ${45 + Math.round(Math.random() * 35)}% ${
        35 + Math.round(Math.random() * 30)
      }% ${50 + Math.round(Math.random() * 25)}%`,
      borderWidth: 1 + Math.round(Math.random() * 2),
      rotation: Math.round(Math.random() * 180),
      duration: 2.2 + Math.random() * 0.8,
    };
  };

  const handleHeroPointerMove = (event) => {
    if (event.timeStamp - lastRippleAt.current < 120) return;
    lastRippleAt.current = event.timeStamp;
    const ripple = createPointerRipple(event);
    setRipples((current) => [...current.slice(-10), ripple]);
  };

  const handleExplanationPointerMove = (event) => {
    if (event.timeStamp - lastExplanationRippleAt.current < 120) return;
    lastExplanationRippleAt.current = event.timeStamp;
    const ripple = createPointerRipple(event);
    setExplanationRipples((current) => [...current.slice(-10), ripple]);
  };

  const removeRipple = (id) => {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  };

  const removeExplanationRipple = (id) => {
    setExplanationRipples((current) => current.filter((ripple) => ripple.id !== id));
  };

  const goToPreviousStep = () => {
    setActiveStep((current) => (current === 0 ? HOW_IT_WORKS_STEPS.length - 1 : current - 1));
  };

  const goToNextStep = () => {
    setActiveStep((current) => (current + 1) % HOW_IT_WORKS_STEPS.length);
  };

  const handleVolunteerLogin = (event) => {
    event.preventDefault();
    const randomName = VOLUNTEER_NAMES[Math.floor(Math.random() * VOLUNTEER_NAMES.length)];
    const randomHours = 4 + Math.floor(Math.random() * 18);

    setVolunteerProfile({
      name: randomName,
      email: loginEmail || 'volunteer@rippleeffect.hk',
      hoursVolunteered: randomHours,
      drops: 3,
      purchases: [],
    });
    setShowLoginModal(false);
    setLoginEmail('');
  };

  const handleLogout = () => {
    setVolunteerProfile(null);
    setShowProfileModal(false);
  };

  const handleRedeemVoucher = (voucher) => {
    if (!volunteerProfile) {
      setShowLoginModal(true);
      return;
    }

    if (volunteerProfile.drops < voucher.cost) {
      window.alert(`Not enough Drops yet. You need ${voucher.cost - volunteerProfile.drops} more Drops.`);
      return;
    }

    setVolunteerProfile((profile) => ({
      ...profile,
      drops: profile.drops - voucher.cost,
      purchases: [
        {
          item: voucher.voucher,
          sponsor: voucher.sponsor,
          cost: voucher.cost,
        },
        ...profile.purchases,
      ],
    }));

    if (voucher.sponsor === 'Fineprint' && voucher.voucher === 'Coffee Voucher') {
      setCoffeeVoucher({
        code: `RIPPLE-${Math.floor(1000 + Math.random() * 9000)}`,
        sponsor: voucher.sponsor,
        voucher: voucher.voucher,
      });
      return;
    }

    setShowProfileModal(true);
  };

  const handleSponsorFormSubmit = (event) => {
    event.preventDefault();
    window.alert('Thanks! Our sponsor team will contact you shortly.');
    setSponsorForm({
      businessName: '',
      contactPerson: '',
      email: '',
      rewardType: 'Voucher',
    });
  };

  return (
    <div className="min-h-screen bg-blue-50 font-sans text-slate-900 selection:bg-cyan-200">
      <nav className="sticky top-0 z-50 border-b border-blue-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 transition hover:opacity-80"
          >
            <RippleLogo />
            <span className="text-lg font-black tracking-tight sm:text-xl">
              The Ripple <span className="text-blue-700">Effect</span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="rounded-full px-4 py-2 text-sm font-semibold text-blue-800/75 transition hover:bg-blue-50 hover:text-blue-950"
              >
                {label}
              </button>
            ))}
          </div>

          {volunteerProfile ? (
            <button
              type="button"
              onClick={() => setShowProfileModal(true)}
              className="rounded-full bg-blue-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Profile · {volunteerProfile.drops} Drops
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowLoginModal(true)}
              className="rounded-full bg-blue-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Login / Signup
            </button>
          )}
        </div>
      </nav>

      <header
        id="home"
        className="relative overflow-hidden"
        onPointerMove={handleHeroPointerMove}
        style={{ backgroundColor: '#1d4ed8' }}
      >
        <div className="pointer-events-none absolute inset-0">
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="cursor-ripple"
              onAnimationEnd={() => removeRipple(ripple.id)}
              style={{
                left: ripple.x,
                top: ripple.y,
                width: ripple.width,
                height: ripple.height,
                borderRadius: ripple.borderRadius,
                borderWidth: ripple.borderWidth,
                animationDuration: `${ripple.duration}s`,
                '--ripple-rotation': `${ripple.rotation}deg`,
              }}
            />
          ))}
        </div>
        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24">
          <div className="mx-auto max-w-5xl text-center">
            <blockquote
              className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: '#ffffff' }}
            >
              “Just as ripples spread out when a single pebble is dropped into water, the actions of
              individuals can have far-reaching effects.”
            </blockquote>
            <p
              className="mt-8 text-sm font-black uppercase tracking-[0.3em]"
              style={{ color: '#dbeafe' }}
            >
              Dalai Lama
            </p>
          </div>
        </div>
      </header>

      <main>
        <section id="explanation" className="scroll-mt-20 border-b border-blue-100 bg-blue-50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">How It Works</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-blue-950 sm:text-5xl">
                One Platform. Every NGO. Real Impact, rewarded.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-blue-950/65">
                People help verified NGOs, earn Drops for their time, and use those Drops for
                rewards from sponsors who want to support real impact.
              </p>
            </div>

            <div
              className="relative mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-6 shadow-2xl shadow-blue-950/20 sm:p-10"
              onPointerMove={handleExplanationPointerMove}
            >
              <div className="pointer-events-none absolute inset-0">
                {explanationRipples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="cursor-ripple"
                    onAnimationEnd={() => removeExplanationRipple(ripple.id)}
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      width: ripple.width,
                      height: ripple.height,
                      borderRadius: ripple.borderRadius,
                      borderWidth: ripple.borderWidth,
                      animationDuration: `${ripple.duration}s`,
                      '--ripple-rotation': `${ripple.rotation}deg`,
                    }}
                  />
                ))}
              </div>
              <div className="mx-auto max-w-4xl text-center text-white">
                <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black text-blue-800 shadow-sm">
                  How it works
                </span>
                <h3 className="mt-7 text-4xl font-black tracking-tight sm:text-5xl">
                  3 easy steps to create a ripple
                </h3>
                <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-blue-50/85">
                  Pick a verified event, give your time, then turn your impact into Drops and rewards.
                </p>
              </div>

              <div className="mx-auto mt-12 max-w-3xl">
                <article className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/15 p-6 text-white shadow-xl shadow-blue-950/10 backdrop-blur-md sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-100">
                        Step {currentStep.number} / {HOW_IT_WORKS_STEPS.length}
                      </p>
                      <h4 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                        {currentStep.title}
                      </h4>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-50/85">
                        {currentStep.copy}
                      </p>
                    </div>
                    {!currentStep.slideImage && (
                      <span className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/15 text-4xl sm:flex">
                        {currentStep.icon}
                      </span>
                    )}
                  </div>

                  <div className="relative mt-10 min-h-72">
                    {currentStep.slideImage ? (
                      <div className="absolute -left-1 top-6 h-52 w-52 overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-md">
                        <img
                          src={currentStep.slideImage}
                          alt={`${currentStep.title} detail illustration`}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="absolute left-0 top-4 flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 text-5xl">
                        {currentStep.icon}
                      </div>
                    )}
                    <div className="absolute left-28 top-32 w-[72%] rotate-[-3deg] rounded-3xl bg-white p-4 text-blue-950 shadow-2xl sm:left-52 sm:top-24 sm:w-[54%] sm:p-5">
                      {currentStep.mockup.map((item, index) => (
                        <div
                          key={item}
                          className={`flex items-center gap-3 border-blue-50 py-3 text-base font-black ${
                            index < currentStep.mockup.length - 1 ? 'border-b' : ''
                          }`}
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm text-blue-700">
                            {index + 1}
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-2">
                    {HOW_IT_WORKS_STEPS.map((step, index) => (
                      <button
                        key={step.title}
                        type="button"
                        onClick={() => setActiveStep(index)}
                        aria-label={`Go to ${step.title}`}
                        className={`h-2.5 rounded-full transition-all ${
                          activeStep === index ? 'w-10 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={goToPreviousStep}
                      className="rounded-full border border-white/25 px-5 py-3 text-sm font-black text-white transition hover:bg-white/10"
                    >
                      ← Previous
                    </button>
                    <button
                      type="button"
                      onClick={goToNextStep}
                      className="rounded-full bg-white px-5 py-3 text-sm font-black text-blue-800 transition hover:bg-blue-50"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="scroll-mt-20 bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">Upcoming Events</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight text-blue-950">
                  Join a cause and earn points
                </h2>
              </div>
              <p className="max-w-xl text-blue-950/60">
                Each verified NGO event shows the date, time, location, map link, WhatsApp group, point
                value, and capacity so users know exactly what they are joining.
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              {EVENTS.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        <section id="ngos" className="scroll-mt-20 border-y border-blue-100 bg-blue-50 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">Verified NGOs</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-blue-950">
                Organisations that issue Kindness Points
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-blue-950/60">
                Only verified organisations can publish events and confirm attendance, protecting the
                value of every Kindness Point earned.
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              {NGOS.map((ngo) => (
                <article
                  key={ngo.name}
                  className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm shadow-blue-950/5"
                >
                  {ngo.coverPhoto ? (
                    <img
                      src={ngo.coverPhoto}
                      alt={`${ngo.name} cover`}
                      className="h-56 w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className={`flex h-56 items-center justify-center bg-gradient-to-br ${ngo.color}`}>
                      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/20 text-6xl backdrop-blur-sm">
                        {ngo.icon}
                      </div>
                    </div>
                  )}
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{ngo.category}</p>
                    <h3 className="mt-2 text-2xl font-black text-blue-950">{ngo.name}</h3>
                    <p className="mt-4 leading-relaxed text-blue-950/65">{ngo.description}</p>
                    <span className="mt-6 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-800">
                      Verified to issue points
                    </span>
                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setExpandedNgo((current) => (current === ngo.name ? null : ngo.name))}
                        className="text-sm font-black text-blue-700 transition hover:text-blue-900 hover:underline"
                        aria-expanded={expandedNgo === ngo.name}
                      >
                        {expandedNgo === ngo.name ? 'Show less ↑' : 'Learn more →'}
                      </button>
                    </div>

                    {expandedNgo === ngo.name && (
                      <div className="mt-6 border-t border-blue-100 pt-6">
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                          Impact
                        </p>
                        <p className="mt-2 text-sm font-semibold leading-relaxed text-blue-950/75">
                          {ngo.impact}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-blue-950/65">{ngo.details}</p>

                        <div className="mt-5 grid gap-3">
                          {ngo.photos
                            .filter((photo) => {
                              if (!ngo.coverPhoto) return true;
                              const imagePhoto = typeof photo === 'object' && photo !== null ? photo : null;
                              return imagePhoto?.src !== ngo.coverPhoto;
                            })
                            .map((photo, index) => {
                            const imagePhoto = typeof photo === 'object' && photo !== null ? photo : null;

                            if (imagePhoto?.src) {
                              return (
                                <div
                                  key={imagePhoto.src}
                                  className="overflow-hidden rounded-2xl border border-blue-100 bg-blue-50 shadow-sm"
                                >
                                  <img
                                    src={imagePhoto.src}
                                    alt={imagePhoto.alt || `${ngo.name} photo ${index + 1}`}
                                    className="h-48 w-full object-cover"
                                    loading="lazy"
                                  />
                                </div>
                              );
                            }

                            return (
                              <div
                                key={`${ngo.name}-placeholder-${index}`}
                                className={`flex min-h-24 items-end rounded-2xl bg-gradient-to-br ${ngo.color} p-4 text-white shadow-sm`}
                              >
                                <div>
                                  <span className="text-2xl">{ngo.icon}</span>
                                  <p className="mt-2 text-sm font-black">{photo}</p>
                                  <p className="text-xs font-medium text-white/75">
                                    Placeholder photo {index + 1}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="marketplace" className="scroll-mt-20 bg-white px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">Sponsor Marketplace</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-blue-950">
                Spend hard-earned points on sponsor vouchers
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-blue-950/60">
                Sponsors issue vouchers for products and services. Users redeem them with Kindness
                Points earned through verified volunteering.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {VOUCHERS.map((voucher) => (
                <article
                  key={voucher.voucher}
                  className={`rounded-3xl border ${voucher.border} bg-gradient-to-b ${voucher.color} p-7 shadow-sm shadow-blue-950/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10`}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{voucher.sponsor}</p>
                  <h3 className="mt-3 text-2xl font-black text-blue-950">{voucher.voucher}</h3>
                  <p className="mt-3 min-h-14 text-blue-950/65">{voucher.description}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-blue-100 pt-5">
                    <span className="text-xl font-black text-blue-800">{voucher.cost} Drops</span>
                    <button
                      type="button"
                      onClick={() => handleRedeemVoucher(voucher)}
                      className="rounded-full bg-blue-700 px-5 py-2 text-sm font-black text-white shadow-sm transition hover:bg-blue-800"
                    >
                      Redeem
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sponsors" className="scroll-mt-20 border-t border-blue-100 bg-blue-50">
          <div className="relative overflow-hidden border-b border-blue-200/70 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 px-4 py-20 text-white sm:px-6">
            <img
              src="/kind-kitchen-1.png"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-950/85 via-blue-900/70 to-blue-800/65" />
            <div className="relative mx-auto max-w-7xl">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-100">Sponsor with purpose</p>
              <h2 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                Support Hong Kong&apos;s NGOs. Get Real Marketing &amp; Foot Traffic.
              </h2>
              <p className="mt-6 max-w-3xl text-lg font-medium text-blue-50/90">
                Sponsor rewards for volunteers and watch your brand grow with purpose.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('sponsor-signup')}
                  className="rounded-full bg-white px-6 py-3 text-sm font-black text-blue-800 transition hover:bg-blue-50"
                >
                  Become a Sponsor - It&apos;s Free
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('sponsor-flow')}
                  className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-black text-white transition hover:bg-white/20"
                >
                  See How It Works
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {SPONSOR_BENEFITS.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5"
                >
                  {benefit.iconImage ? (
                    <img
                      src={benefit.iconImage}
                      alt={`${benefit.title} icon`}
                      className="h-16 w-16 rounded-2xl object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-3xl">{benefit.icon}</span>
                  )}
                  <h3 className="mt-4 text-xl font-black text-blue-950">{benefit.title}</h3>
                  <p className="mt-3 leading-relaxed text-blue-950/65">{benefit.copy}</p>
                </article>
              ))}
            </div>

            <div id="sponsor-flow" className="mt-16 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm shadow-blue-950/5 sm:p-10">
              <div className="text-center">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-700">How it works</p>
                <h3 className="mt-3 text-3xl font-black tracking-tight text-blue-950 sm:text-4xl">
                  Launch your sponsorship in four simple steps
                </h3>
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {SPONSOR_STEPS.map((step, index) => (
                  <article
                    key={step.title}
                    className="rounded-3xl border border-blue-100 bg-gradient-to-b from-white to-blue-50 p-5"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white">
                      {index + 1}
                    </span>
                    <h4 className="mt-4 text-xl font-black text-blue-950">{step.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-blue-950/65">{step.copy}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm shadow-blue-950/5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Local business spotlight</p>
                <h4 className="mt-3 text-2xl font-black text-blue-950">Perfect for cafes, gyms, and shops</h4>
                <div className="mt-6 space-y-3">
                  {LOCAL_SPONSORS.map((sponsor) => (
                    <div
                      key={sponsor.name}
                      className="rounded-2xl border border-blue-700/40 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-5 text-white shadow-md shadow-blue-950/20"
                    >
                      <p className="text-sm font-black uppercase tracking-widest text-blue-100">{sponsor.name}</p>
                      <p className="mt-2 text-base font-semibold leading-relaxed text-blue-50">
                        “{sponsor.quote}”
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-blue-700/40 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-5 text-white shadow-md shadow-blue-950/20">
                  <p className="text-sm font-black uppercase tracking-widest text-blue-100">Fineprint</p>
                  <p className="mt-2 text-base font-semibold leading-relaxed text-blue-50">
                    &ldquo;We got 87 new customers in the first month!&rdquo;
                  </p>
                </div>
              </article>
            </div>

            <div className="mt-16 grid gap-7 lg:grid-cols-3">
              <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm shadow-blue-950/5 lg:col-span-2">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Success stories</p>
                <h4 className="mt-3 text-2xl font-black text-blue-950">Impact you can measure</h4>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="text-sm font-black uppercase tracking-wider text-blue-700">Volunteers engaged</p>
                    <p className="mt-2 text-3xl font-black text-blue-950">3,420</p>
                  </div>
                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="text-sm font-black uppercase tracking-wider text-blue-700">Rewards redeemed</p>
                    <p className="mt-2 text-3xl font-black text-blue-950">8,960</p>
                  </div>
                  <div className="rounded-2xl bg-blue-50 p-5">
                    <p className="text-sm font-black uppercase tracking-wider text-blue-700">Businesses partnered</p>
                    <p className="mt-2 text-3xl font-black text-blue-950">126</p>
                  </div>
                </div>
              </article>

              <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm shadow-blue-950/5">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Partner logos</p>
                <h4 className="mt-3 text-2xl font-black text-blue-950">Featured partner logos</h4>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="flex h-24 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <img
                      src="/sponsor-logo-fineprint.png"
                      alt="Fineprint logo"
                      className="max-h-full w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex h-24 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <img
                      src="/sponsor-logo-patagonia.png"
                      alt="Patagonia logo"
                      className="max-h-full w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex h-24 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <img
                      src="/sponsor-logo-just-climb.png"
                      alt="Just ClimB logo"
                      className="max-h-full w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex h-24 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 p-3">
                    <img
                      src="/sponsor-logo-slowood.png"
                      alt="Slowood logo"
                      className="max-h-full w-full object-contain mix-blend-multiply"
                      loading="lazy"
                    />
                  </div>
                </div>
              </article>
            </div>

            <div
              id="sponsor-signup"
              className="mt-16 rounded-[2rem] bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 p-7 text-white shadow-xl shadow-blue-950/15 sm:p-10"
            >
              <p className="text-sm font-black uppercase tracking-[0.22em] text-blue-100">Start sponsoring today</p>
              <h4 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Become a sponsor with minimal friction
              </h4>
              <form onSubmit={handleSponsorFormSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  required
                  value={sponsorForm.businessName}
                  onChange={(event) =>
                    setSponsorForm((current) => ({ ...current, businessName: event.target.value }))
                  }
                  placeholder="Business Name"
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white placeholder:text-blue-100 outline-none transition focus:border-white/60 focus:bg-white/20"
                />
                <input
                  type="text"
                  required
                  value={sponsorForm.contactPerson}
                  onChange={(event) =>
                    setSponsorForm((current) => ({ ...current, contactPerson: event.target.value }))
                  }
                  placeholder="Contact Person"
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white placeholder:text-blue-100 outline-none transition focus:border-white/60 focus:bg-white/20"
                />
                <input
                  type="email"
                  required
                  value={sponsorForm.email}
                  onChange={(event) =>
                    setSponsorForm((current) => ({ ...current, email: event.target.value }))
                  }
                  placeholder="Email"
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white placeholder:text-blue-100 outline-none transition focus:border-white/60 focus:bg-white/20"
                />
                <select
                  value={sponsorForm.rewardType}
                  onChange={(event) =>
                    setSponsorForm((current) => ({ ...current, rewardType: event.target.value }))
                  }
                  className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white outline-none transition focus:border-white/60 focus:bg-white/20"
                >
                  <option value="Voucher" className="text-blue-950">
                    Voucher
                  </option>
                  <option value="Merchandise" className="text-blue-950">
                    Merchandise
                  </option>
                  <option value="Experience" className="text-blue-950">
                    Experience
                  </option>
                </select>
                <button
                  type="submit"
                  className="md:col-span-2 rounded-full bg-white px-6 py-3 text-sm font-black text-blue-800 transition hover:bg-blue-50"
                >
                  Start Sponsoring Today
                </button>
              </form>
            </div>
          </div>
        </section>

        <section
          id="leaderboards"
          className="scroll-mt-20 border-t border-blue-100 bg-gradient-to-b from-blue-50 to-white px-4 py-20 sm:px-6"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">Leaderboards</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-blue-950">
                Celebrate members and sponsors making the biggest ripple
              </h2>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              <LeaderboardTable
                title="All-Time Top Members"
                subtitle="Lifetime Kindness Points earned"
                rows={ALL_TIME_MEMBERS}
              />
              <LeaderboardTable
                title="Monthly Top Members"
                subtitle="Top 10 earners this month"
                rows={MONTHLY_MEMBERS}
              />
              <LeaderboardTable
                title="Top Sponsors"
                subtitle="Points redeemed with each sponsor"
                rows={SPONSOR_LEADERS}
              />
            </div>
          </div>
        </section>
      </main>

      {showLoginModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-blue-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-blue-100 bg-white p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">
                  Volunteer account
                </p>
                <h2 className="mt-2 text-2xl font-black text-blue-950">Login / Signup</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowLoginModal(false)}
                className="text-sm font-black text-blue-700 hover:text-blue-900"
              >
                ✕
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-blue-950/65">
              Create a demo volunteer profile and start with <strong>3 free Drops</strong> to try the
              marketplace.
            </p>
            <form onSubmit={handleVolunteerLogin} className="mt-6 space-y-4">
              <input
                type="email"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                placeholder="you@email.com"
                className="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-950 outline-none transition focus:border-blue-400 focus:bg-white"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-800"
              >
                Continue with 3 free Drops
              </button>
            </form>
          </div>
        </div>
      )}

      {showProfileModal && volunteerProfile && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-blue-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-blue-100 bg-white p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-700">
                  Volunteer profile
                </p>
                <h2 className="mt-2 text-3xl font-black text-blue-950">{volunteerProfile.name}</h2>
                <p className="mt-1 text-sm text-blue-950/55">{volunteerProfile.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="text-sm font-black text-blue-700 hover:text-blue-900"
              >
                ✕
              </button>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-blue-50 p-5">
                <p className="text-xs font-black uppercase tracking-widest text-blue-700">
                  Hours volunteered
                </p>
                <p className="mt-2 text-3xl font-black text-blue-950">
                  {volunteerProfile.hoursVolunteered}
                </p>
              </div>
              <div className="rounded-2xl bg-blue-700 p-5 text-white">
                <p className="text-xs font-black uppercase tracking-widest text-blue-100">
                  Current Drops
                </p>
                <p className="mt-2 text-3xl font-black">{volunteerProfile.drops}</p>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                Marketplace purchases
              </p>
              <div className="mt-3 space-y-2">
                {volunteerProfile.purchases.length > 0 ? (
                  volunteerProfile.purchases.map((purchase, index) => (
                    <div key={`${purchase.item}-${index}`} className="rounded-2xl bg-blue-50 p-4">
                      <p className="font-black text-blue-950">{purchase.item}</p>
                      <p className="text-sm text-blue-950/60">
                        {purchase.sponsor} · {purchase.cost} Drops
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="rounded-2xl bg-blue-50 p-4 text-sm font-semibold text-blue-950/60">
                    No purchases yet. Redeem a marketplace voucher to see it here.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-7 w-full rounded-full border border-blue-200 px-5 py-3 text-sm font-black text-blue-800 transition hover:bg-blue-50"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {coffeeVoucher && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-blue-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-2xl">
            <div className="bg-gradient-to-br from-blue-700 to-cyan-500 px-7 py-8 text-center text-white">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-100">
                Coffee voucher
              </p>
              <h2 className="mt-3 text-3xl font-black">Enjoy your coffee</h2>
              <p className="mt-2 text-sm font-medium text-blue-50">
                Show this ticket at Fineprint to redeem.
              </p>
            </div>

            <div className="p-7">
              <div className="mx-auto grid h-44 w-44 grid-cols-7 gap-1 rounded-3xl border-4 border-blue-950 bg-white p-4">
                {Array.from({ length: 49 }).map((_, index) => {
                  const filled = [0, 1, 2, 4, 6, 7, 9, 10, 13, 14, 16, 18, 20, 22, 24, 25, 28, 30, 32, 34, 35, 38, 40, 42, 43, 44, 46, 48].includes(index);
                  return (
                    <span
                      key={index}
                      className={`rounded-sm ${filled ? 'bg-blue-950' : 'bg-blue-50'}`}
                    />
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-blue-50 p-4 text-center">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">
                  Voucher code
                </p>
                <p className="mt-1 text-xl font-black text-blue-950">{coffeeVoucher.code}</p>
                <p className="mt-2 text-sm font-semibold text-blue-950/60">
                  1 Fineprint Coffee Voucher
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-800"
                >
                  Download / Print Ticket
                </button>
                <button
                  type="button"
                  onClick={() => window.alert('Ticket saved to your Apple Wallet demo pass.')}
                  className="rounded-full border border-blue-200 px-5 py-3 text-sm font-black text-blue-800 transition hover:bg-blue-50"
                >
                  Save ticket to iPhone
                </button>
                <button
                  type="button"
                  onClick={() => setCoffeeVoucher(null)}
                  className="text-sm font-black text-blue-700 hover:text-blue-900 hover:underline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-blue-100 bg-white px-4 py-8 text-center text-sm text-blue-950/55">
        © 2026 The Ripple Effect · Far-reaching effects from individual action.
      </footer>
    </div>
  );
}
