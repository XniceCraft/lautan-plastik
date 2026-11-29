export default function NotFound() {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(0,28rem)] content-center items-center justify-center gap-10 bg-sky-50 px-6 py-12 text-center text-slate-900 md:grid-cols-[repeat(2,minmax(0,28rem))] md:gap-16 md:text-left">
      <svg viewBox="0 0 400 320" className="w-full md:order-last" aria-hidden="true">
        <circle cx="200" cy="160" r="140" className="fill-sky-200" />
        <rect x="40" y="276" width="320" height="8" rx="4" className="fill-slate-900" />
        <path d="M56 92l76-28v184l-76 28z" className="fill-emerald-300" />
        <path d="M132 64l76 28v184l-76-28z" className="fill-emerald-400" />
        <path d="M208 92l76-28v184l-76 28z" className="fill-emerald-300" />
        <path
          d="M78 244c10-60 78-28 82-84s62-26 82-62"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="2 16"
          className="stroke-slate-900"
        />
        <circle cx="78" cy="244" r="10" className="fill-slate-900" />
        <path
          d="M284 220l62 62"
          fill="none"
          strokeWidth="26"
          strokeLinecap="round"
          className="stroke-slate-900"
        />
        <circle cx="244" cy="180" r="64" strokeWidth="16" className="fill-white stroke-sky-600" />
        <path
          d="M224 164a20 20 0 1 1 31 17c-8 5-11 9-11 19"
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          className="stroke-slate-900"
        />
        <circle cx="244" cy="220" r="8" className="fill-slate-900" />
        <g className="fill-white">
          <circle cx="318" cy="94" r="10" />
          <circle cx="342" cy="136" r="5" />
          <circle cx="96" cy="52" r="7" />
        </g>
      </svg>
      <div>
        <h1 className="text-3xl font-bold">
          <span className="mb-3 block text-8xl font-black tracking-tight text-sky-600">404</span>
          Page not found
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          This page doesn't exist or has moved. Check the address for typos, or start again from
          home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold md:justify-start">
          <a
            href="/"
            className="rounded-lg border-2 border-slate-900 bg-slate-900 px-5 py-2 text-sm text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Back to home
          </a>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="rounded-lg border-2 border-slate-900 px-5 py-2 text-sm transition-colors hover:bg-slate-900 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Go back
          </button>
        </div>
      </div>
    </main>
  )
}
