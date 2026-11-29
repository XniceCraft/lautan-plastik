export default function Unauthenticated() {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(0,28rem)] content-center items-center justify-center gap-10 bg-amber-50 px-6 py-12 text-center text-slate-900 md:grid-cols-[repeat(2,minmax(0,28rem))] md:gap-16 md:text-left">
      <svg viewBox="0 0 400 320" className="w-full md:order-last" aria-hidden="true">
        <circle cx="200" cy="160" r="140" className="fill-amber-200" />
        <rect x="40" y="276" width="320" height="8" rx="4" className="fill-slate-900" />
        <path
          d="M110 150v-45a60 60 0 0 1 120 0v45"
          fill="none"
          strokeWidth="24"
          className="stroke-slate-700"
        />
        <rect x="80" y="136" width="180" height="140" rx="20" className="fill-amber-500" />
        <path
          d="M170 136h70a20 20 0 0 1 20 20v100a20 20 0 0 1-20 20h-70z"
          className="fill-amber-600"
        />
        <path
          d="M170 176a22 22 0 0 1 11 41l7 31h-36l7-31a22 22 0 0 1 11-41z"
          className="fill-slate-900"
        />
        <g transform="translate(-4 -12) rotate(-35 307 195)">
          <path
            d="M298 200h18v76l-9 10-9-10v-12h-14v-14h14v-10h-10v-14h10z"
            className="fill-slate-900"
          />
          <circle cx="307" cy="178" r="30" className="fill-slate-900" />
          <circle cx="307" cy="170" r="10" className="fill-amber-200" />
        </g>
        <g className="fill-white">
          <circle cx="302" cy="70" r="10" />
          <circle cx="332" cy="102" r="5" />
          <circle cx="74" cy="92" r="7" />
        </g>
      </svg>
      <div>
        <h1 className="text-3xl font-bold">
          <span className="mb-3 block text-8xl font-black tracking-tight text-amber-600">401</span>
          Sign in to continue
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          This page is only available to signed-in users. Sign in, then open it again.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold md:justify-start">
          <a
            href="/login"
            className="rounded-lg border-2 border-slate-900 bg-slate-900 px-5 py-2 text-sm text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Sign in
          </a>
          <a
            href="/"
            className="rounded-lg border-2 border-slate-900 px-5 py-2 text-sm transition-colors hover:bg-slate-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Back to home
          </a>
        </div>
      </div>
    </main>
  )
}
