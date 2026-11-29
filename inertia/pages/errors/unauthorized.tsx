export default function Unauthorized() {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(0,28rem)] content-center items-center justify-center gap-10 bg-rose-50 px-6 py-12 text-center text-slate-900 md:grid-cols-[repeat(2,minmax(0,28rem))] md:gap-16 md:text-left">
      <svg viewBox="0 0 400 320" className="w-full md:order-last" aria-hidden="true">
        <circle cx="200" cy="160" r="140" className="fill-rose-200" />
        <rect x="40" y="276" width="320" height="8" rx="4" className="fill-slate-900" />
        <path
          d="M200 42l100 36v74c0 62-40 104-100 128-60-24-100-66-100-128V78z"
          className="fill-rose-500"
        />
        <path d="M200 42l100 36v74c0 62-40 104-100 128z" className="fill-rose-600" />
        <circle cx="200" cy="150" r="58" className="fill-white" />
        <rect x="162" y="138" width="76" height="24" rx="6" className="fill-rose-600" />
        <g className="fill-slate-900">
          <rect x="62" y="216" width="14" height="62" rx="3" />
          <rect x="324" y="216" width="14" height="62" rx="3" />
        </g>
        <rect x="46" y="204" width="308" height="34" rx="8" className="fill-white" />
        <path
          d="M78 204h30l-22 34H56zM138 204h30l-22 34h-30zM198 204h30l-22 34h-30zM258 204h30l-22 34h-30zM318 204h28l-22 34h-28z"
          className="fill-slate-900"
        />
        <g className="fill-white">
          <circle cx="82" cy="94" r="8" />
          <circle cx="322" cy="74" r="10" />
          <circle cx="338" cy="144" r="5" />
        </g>
      </svg>
      <div>
        <h1 className="text-3xl font-bold">
          <span className="mb-3 block text-8xl font-black tracking-tight text-rose-600">403</span>
          Access denied
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Your account doesn't have permission to open this page. Ask an administrator for access.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-semibold md:justify-start">
          <a
            href="/"
            className="rounded-lg border-2 border-slate-900 bg-slate-900 px-5 py-2 text-sm text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            Back to home
          </a>
        </div>
      </div>
    </main>
  )
}
