import { useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'How It Works', id: 'explanation' },
  { label: 'Events', id: 'events' },
  { label: 'NGOs', id: 'ngos' },
  { label: 'Marketplace', id: 'marketplace' },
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
  },
  {
    name: 'Clean Oceans Hong Kong',
    category: 'Ocean cleanup',
    description:
      'A coastal action group dedicated to removing marine waste from Hong Kong beaches, tracking debris data, and educating communities on ocean protection.',
    color: 'from-cyan-200 via-blue-500 to-blue-800',
    icon: '🪸',
  },
  {
    name: 'Kind Kitchen HK',
    category: 'Food kitchen & distributor',
    description:
      'A community kitchen preparing meals, rescuing surplus food, and distributing essential supplies to families, elderly residents, and people in need.',
    color: 'from-sky-200 via-cyan-500 to-blue-700',
    icon: '🥬',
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
      <div className={`flex h-44 items-end bg-gradient-to-br ${event.color} p-6 text-white`}>
        <div>
          <span className="text-5xl">{event.icon}</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-white/80">{event.type}</p>
        </div>
      </div>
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
  const lastRippleAt = useRef(0);

  const handleHeroPointerMove = (event) => {
    if (event.timeStamp - lastRippleAt.current < 120) return;
    lastRippleAt.current = event.timeStamp;

    const rect = event.currentTarget.getBoundingClientRect();
    const width = 90 + Math.round(Math.random() * 110);
    const height = width * (0.55 + Math.random() * 0.65);
    const ripple = {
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

    setRipples((current) => [...current.slice(-10), ripple]);
  };

  const removeRipple = (id) => {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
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

          <button
            type="button"
            onClick={() => scrollToSection('events')}
            className="rounded-full bg-blue-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-800"
          >
            Find Events
          </button>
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
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-700">The Big Picture</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-blue-950 sm:text-5xl">
                Every massive wave starts with a single drop.
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-xl font-semibold leading-relaxed text-blue-900/80">
                What if we could turn human kindness into a measurable, rewarding, and sustainable
                global currency?
              </p>
            </div>

            <div className="mt-14 grid gap-7 lg:grid-cols-3">
              <article className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm shadow-blue-950/5">
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-black uppercase tracking-widest text-blue-800">
                  The Problem
                </span>
                <h3 className="mt-5 text-2xl font-black text-blue-950">Doing good is fragmented.</h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-blue-950/65">
                  <p>
                    <strong className="text-blue-950">For volunteers:</strong> finding verified,
                    legitimate NGOs is a chore, and their efforts often feel unseen.
                  </p>
                  <p>
                    <strong className="text-blue-950">For NGOs:</strong> non-profits face volunteer
                    churn, limited marketing budgets, and logistical transparency challenges.
                  </p>
                  <p>
                    <strong className="text-blue-950">For sponsors:</strong> companies want ESG
                    impact and conscious consumers, but blind checks provide little transparency or
                    engagement.
                  </p>
                </div>
              </article>

              <article className="rounded-3xl border border-blue-200 bg-white p-7 shadow-sm shadow-blue-950/5">
                <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
                  The Solution
                </span>
                <h3 className="mt-5 text-2xl font-black text-blue-950">The Ripple Effect.</h3>
                <p className="mt-4 leading-relaxed text-blue-950/70">
                  A unified platform that gamifies social impact, connecting eager volunteers,
                  vetted NGOs, and purposeful brands into a self-sustaining ecosystem.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    ['Discover & Do', 'Users find verified local or global NGO events.'],
                    ['Earn Drops', 'Every hour of verified service rewards the user with 1 Drop.'],
                    ['Redeem', 'Users spend Drops in a curated marketplace for partner rewards.'],
                  ].map(([title, body]) => (
                    <div key={title} className="rounded-2xl bg-blue-50 p-4">
                      <p className="font-black text-blue-800">{title}</p>
                      <p className="mt-1 text-sm text-blue-950/65">{body}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-3xl border border-blue-700 bg-blue-800 p-7 text-white shadow-sm shadow-blue-950/15">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-cyan-100">
                  The Win-Win-Win
                </span>
                <h3 className="mt-5 text-2xl font-black">Value for everyone.</h3>
                <div className="mt-6 space-y-4">
                  {[
                    ['Volunteers', 'Give time, energy, and passion.', 'Get rewards, a verified impact resume, and community.'],
                    ['NGOs', 'Give verified, structured events.', 'Get motivated volunteers and automated event management.'],
                    ['Sponsors', 'Give funding and marketplace rewards.', 'Get transparent ESG metrics, loyalty, and conscious consumers.'],
                  ].map(([audience, give, get]) => (
                    <div key={audience} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="font-black text-cyan-100">{audience}</p>
                      <p className="mt-2 text-sm text-slate-300">{give}</p>
                      <p className="mt-1 text-sm text-white">{get}</p>
                    </div>
                  ))}
                </div>
              </article>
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
                <article key={ngo.name} className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm shadow-blue-950/5">
                  <div className={`flex h-56 items-center justify-center bg-gradient-to-br ${ngo.color}`}>
                    <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white/20 text-6xl backdrop-blur-sm">
                      {ngo.icon}
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{ngo.category}</p>
                    <h3 className="mt-2 text-2xl font-black text-blue-950">{ngo.name}</h3>
                    <p className="mt-4 leading-relaxed text-blue-950/65">{ngo.description}</p>
                    <span className="mt-6 inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-blue-800">
                      Verified to issue points
                    </span>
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
                    <span className="text-xl font-black text-blue-800">{voucher.cost} pts</span>
                    <button
                      type="button"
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

      <footer className="border-t border-blue-100 bg-white px-4 py-8 text-center text-sm text-blue-950/55">
        © 2026 The Ripple Effect · Far-reaching effects from individual action.
      </footer>
    </div>
  );
}
