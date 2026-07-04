import { useState } from 'react'

const PRIZES = [
  {
    id: 'arabica',
    brand: '%Arabica HK',
    title: '1 Espresso Voucher',
    cost: 2,
    accent: 'from-amber-500 to-orange-600',
    emoji: '☕',
  },
  {
    id: 'fineprint',
    brand: 'Fineprint',
    title: 'Sourdough & Coffee Combo',
    cost: 3,
    accent: 'from-stone-600 to-stone-800',
    emoji: '🥖',
  },
  {
    id: 'slowood',
    brand: 'Slowood',
    title: 'HK$50 Shopping Voucher',
    cost: 5,
    accent: 'from-emerald-500 to-teal-700',
    emoji: '🌿',
  },
]

const STEPS = [
  {
    step: 1,
    title: 'Clean beaches with certified HK NGOs',
    description: 'Join organised shoreline cleanups across Hong Kong with trusted environmental partners.',
    icon: '🏖️',
  },
  {
    step: 2,
    title: 'Earn 1 point per hour',
    description: 'Every hour you volunteer is logged and credited to your EcoPoints balance.',
    icon: '⏱️',
  },
  {
    step: 3,
    title: 'Exchange points for local goods',
    description: 'Redeem vouchers from beloved Hong Kong cafés, bakeries, and sustainable shops.',
    icon: '🎁',
  },
]

const DUMMY_EMAIL = 'volunteer@ecotime.hk'

export default function App() {
  const [email, setEmail] = useState(null)
  const [points, setPoints] = useState(3)
  const [successMessage, setSuccessMessage] = useState(null)

  const isLoggedIn = email !== null

  function handleLogin() {
    setEmail(DUMMY_EMAIL)
    setPoints(3)
    setSuccessMessage(null)
  }

  function handleLogout() {
    setEmail(null)
    setSuccessMessage(null)
  }

  function handleJoinWave() {
    if (!isLoggedIn) {
      handleLogin()
    }
  }

  function handleRedeem(cost) {
    if (!isLoggedIn) {
      alert('Please log in first!')
      return
    }
    if (points < cost) {
      alert('Not enough EcoPoints!')
      return
    }
    setPoints((prev) => prev - cost)
    setSuccessMessage('🎉 Voucher code sent to your email!')
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 text-left">
      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-xl font-bold tracking-tight text-teal-800 sm:text-2xl">
            EcoTime HK
          </span>

          <div className="flex items-center gap-3 sm:gap-4">
            {isLoggedIn ? (
              <>
                <span className="hidden text-sm text-slate-600 sm:inline">{email}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
                  🏆 {points} EcoPoints
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-cyan-900 to-teal-800 px-4 py-20 sm:px-6 sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-cyan-400 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-cyan-200/90">
            Hong Kong Beach Cleanup Timebank
          </p>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            1,245 kg of Ocean Trash Collected from HK Beaches
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-cyan-100/90">
            Turn your volunteer hours into rewards from local businesses. Every cleanup counts toward a cleaner harbour.
          </p>
          <button
            type="button"
            onClick={handleJoinWave}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-teal-900 shadow-xl transition hover:scale-105 hover:bg-cyan-50"
          >
            Join the Wave
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">How It Works</h2>
          <p className="mt-3 text-slate-600">Three simple steps from shoreline to rewards.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {STEPS.map(({ step, title, description, icon }) => (
            <div
              key={step}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-teal-50 text-2xl">
                {icon}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Step {step}
              </span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marketplace */}
      <section className="border-t border-slate-200 bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">EcoPoints Marketplace</h2>
            <p className="mt-3 text-slate-600">
              Redeem your volunteer hours for premium local experiences.
            </p>
          </div>

          {successMessage && (
            <div
              role="status"
              className="mb-8 flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-6 py-4 text-center text-lg font-semibold text-emerald-800 shadow-sm"
            >
              {successMessage}
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-3">
            {PRIZES.map(({ id, brand, title, cost, accent, emoji }) => (
              <article
                key={id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-36 items-center justify-center bg-gradient-to-br ${accent} text-5xl`}
                >
                  {emoji}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    {brand}
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Cost:{' '}
                    <span className="font-semibold text-teal-700">
                      {cost} Point{cost !== 1 ? 's' : ''}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRedeem(cost)}
                    className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition group-hover:bg-teal-800 hover:bg-teal-700"
                  >
                    Redeem
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Phase 2 Future Vision */}
      <section className="border-t border-slate-200 bg-slate-100 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-center text-xl font-bold text-slate-700">
            Phase 2 Scalability
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-100 text-lg">
                🏛️
              </div>
              <h3 className="font-semibold text-slate-800">NGO Portal</h3>
              <p className="mt-2 text-sm text-slate-500">
                Dashboard for certified NGOs to schedule cleanups, verify volunteer hours, and
                issue EcoPoints in real time.
              </p>
              <span className="mt-4 inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                Coming Soon
              </span>
            </div>

            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-lg">
                📢
              </div>
              <h3 className="font-semibold text-slate-800">Corporate Sponsor Banner Spaces</h3>
              <p className="mt-2 text-sm text-slate-500">
                Premium ad slots for eco-conscious brands to sponsor cleanup events and reach
                engaged Hong Kong volunteers.
              </p>
              <span className="mt-4 inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-900 px-4 py-6 text-center text-sm text-slate-400">
        © 2026 EcoTime HK · Protecting Hong Kong&apos;s coastlines, one hour at a time.
      </footer>
    </div>
  )
}
