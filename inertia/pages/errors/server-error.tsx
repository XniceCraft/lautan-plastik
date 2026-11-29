export default function ServerError() {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(0,28rem)] content-center items-center justify-center gap-10 bg-violet-50 px-6 py-12 text-center text-slate-900 md:grid-cols-[repeat(2,minmax(0,28rem))] md:gap-16 md:text-left">
      <svg viewBox="0 0 400 320" className="w-full md:order-last" aria-hidden="true">
        <circle cx="200" cy="160" r="140" className="fill-violet-200" />
        <rect x="40" y="276" width="320" height="8" rx="4" className="fill-slate-900" />
        <g className="fill-white">
          <circle cx="204" cy="66" r="18" />
          <circle cx="230" cy="48" r="24" />
          <circle cx="262" cy="34" r="16" />
        </g>
        <rect x="100" y="212" width="160" height="64" rx="12" className="fill-slate-800" />
        <rect x="100" y="142" width="160" height="64" rx="12" className="fill-slate-700" />
        <rect
          x="104"
          y="72"
          width="160"
          height="64"
          rx="12"
          transform="rotate(-8 184 104)"
          className="fill-violet-600"
        />
        <g className="fill-emerald-400">
          <circle cx="126" cy="174" r="8" />
          <circle cx="126" cy="244" r="8" />
        </g>
        <circle cx="127" cy="112" r="8" className="fill-rose-400" />
        <g fill="none" strokeWidth="8" strokeLinecap="round">
          <path d="M156 174h76M156 244h76" className="stroke-slate-500" />
          <path d="M157 108l75-11" className="stroke-violet-300" />
          <path d="M260 244h20a24 24 0 0 0 24-24v-16" className="stroke-slate-900" />
          <path d="M296 146v-18M312 146v-18" className="stroke-slate-900" />
        </g>
        <rect x="284" y="146" width="40" height="46" rx="10" className="fill-violet-600" />
        <path d="M78 60l-22 42h20l-8 36 34-50H82l14-28z" className="fill-amber-400" />
        <path d="M336 78l4 14 14 4-14 4-4 14-4-14-14-4 14-4z" className="fill-amber-400" />
      </svg>
      <div>
        <h1 className="text-3xl font-bold">
          <span className="mb-3 block text-8xl font-black tracking-tight text-violet-600">500</span>
          Server error
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          The server couldn't complete your request. Try again in a few moments.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold md:justify-start">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg border-2 border-slate-900 bg-slate-900 px-5 py-2 text-sm text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Try again
          </button>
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
