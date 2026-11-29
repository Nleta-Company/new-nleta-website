
  import AccidentReportsClient from "./AccidentReportsClient";

  export default function NewsPage() {
    return (
      <div className="min-h-screen bg-white">
        {/* =========================================================
            NEWS HERO
        ========================================================= */}
        <section
          className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-[#071b2f] bg-cover bg-center text-white sm:min-h-[620px]"
          style={{
            backgroundImage: "url('/images/nleta-news-bg.png')",
            backgroundPosition: "center center",
          }}
        >
          {/* Dark cinematic overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(3,12,24,0.78)_0%,rgba(7,27,47,0.72)_45%,rgba(3,12,24,0.92)_100%)]"
          />

          {/* Subtle blue glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[110px]"
          />

          {/* Grid pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:52px_52px]"
          />

          {/* Decorative borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

        
          <div className="relative z-10 mx-auto w-full max-w-5xl px-6 py-24 text-center sm:px-8 lg:px-10 lg:py-28">
            {/* Eyebrow */}
            <div className="mx-auto flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-cyan-300/80 sm:w-12" />

              <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1.5 backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300 sm:text-xs">
                  NLETA Information Centre
                </p>
              </div>

              <span className="h-px w-8 bg-cyan-300/80 sm:w-12" />
            </div>

            {/* Main heading */}
            <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              News &amp;{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">
                Accident Reports
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8 lg:text-lg">
              Stay informed with the latest NLETA announcements,
              engineering developments, safety information, industry
              updates and verified accident report records.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#nleta-updates"
                className="group inline-flex items-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-[#071b2f] shadow-[0_10px_35px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-300 hover:shadow-[0_14px_40px_rgba(34,211,238,0.18)]"
              >
                Explore NLETA Updates
                <span className="ml-2 transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>

              <a
                href="#accidental-report"
                className="group inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Explore Accident Reports
                <span className="ml-2 transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </div>

            {/* Status indicator */}
            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-300/80">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              Official information portal
            </div>
          </div>
        </section>


        {/* =========================================================
      NLETA UPDATES
  ========================================================= */}
        <section
          id="nleta-updates"
          className="relative scroll-mt-24 overflow-hidden bg-white py-16 sm:py-20"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-cyan-400/[0.05] blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#171247]/[0.04] blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">

            {/* Section Header */}
            <div className="flex flex-col gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1 w-8 rounded-full bg-cyan-500" />

                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#171247]/60">
                    Official Announcements
                  </span>
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-[#171247] sm:text-4xl">
                  NLETA{" "}
                  <span className="text-cyan-600">Updates</span>
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                  Discover NLETA's latest initiatives, technical
                  developments, publications and important announcements.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-xs font-bold text-cyan-700">
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                NLETA Official Updates
              </div>
            </div>

            {/* Update Cards */}
            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">

              {/* =====================================================
            UPDATE 1: DIGITAL INSPECTION METHODOLOGY
        ===================================================== */}
              {/* =====================================================
                UPDATE 1: DIGITAL INSPECTION METHODOLOGY
            ===================================================== */}
              <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:shadow-lg">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#171247] via-cyan-500 to-cyan-300" />

                {/* Compact preview image */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src="/images/certificate.png"
                    alt="NLETA digital Lift and Escalator inspection certificate"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b2f]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                      Digital Inspection
                    </p>
                    <p className="text-sm font-bold text-white">
                      Evidence-Based Assessment
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-cyan-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-700">
                      Inspection Innovation
                    </span>
                    <span className="text-xs font-semibold text-slate-400">NLETA</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-[#171247]">
                    India's First &amp; Best European-Assessed Digital Inspection Methodology
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A new benchmark in independent Lift &amp; Escalator inspection.
                  </p>

                  <details className="group/details mt-4 border-t border-slate-100 pt-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-cyan-700 hover:text-cyan-900 [&::-webkit-details-marker]:hidden">
                      More details
                      <span className="text-lg leading-none transition-transform group-open/details:rotate-180">⌄</span>
                    </summary>

                    <div className="mt-3 space-y-4 text-sm leading-6 text-slate-600">
                      <p>
                        NLETA introduces India's First and Best digitally governed,
                        evidence-based Lift &amp; Escalator inspection process,
                        developed around European conformity assessment principles
                        and certified by Eurocert for compliance with ISO/IEC 17020:2026.
                      </p>

                      <div>
                        <h4 className="font-bold text-[#171247]">
                          What makes the inspection process unique?
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 pl-5">
                          <li><strong>Standards-based checkpoints:</strong> Inspection points mapped to applicable standards, clauses, acts and rules.</li>
                          <li><strong>Physical evidence-based assessment:</strong> Site observations, photographs and measurements support each assessment.</li>
                          <li><strong>Unbiased digital inspection:</strong> A controlled online process designed to minimize subjectivity and external influence.</li>
                          <li><strong>Tamper-evident records:</strong> Secure evidence, controlled access and traceability.</li>
                          <li><strong>Objective technical reporting:</strong> Findings supported by verifiable evidence and technical references.</li>
                        </ul>
                      </div>

                      <div className="rounded-xl bg-[#071b2f] p-4 text-center text-sm font-bold text-white">
                        One Lift. One Technical Standard.
                        <span className="block text-cyan-300">One Evidence-Based Assessment.</span>
                      </div>

                      <p className="text-xs font-semibold text-slate-500">
                        NLETA – India's First &amp; Best Approach to Independent,
                        Impartial and Digitally Traceable Lift &amp; Escalator Inspection.
                      </p>
                    </div>
                  </details>
                </div>
              </article>

              {/* =====================================================
                  UPDATE 2: THINK LIKE A MACHINE
              ===================================================== */}
              <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#171247] via-orange-400 to-amber-300" />

                {/* Compact book cover */}
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-slate-100">
                  <img
                    src="/images/cover.jpeg"
                    alt="Think Like a Machine — The VT Edition by A.H. Bakshi"
                    className="h-full w-full object-contain object-center"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-700">
                      Book Publication
                    </span>
                    <span className="text-xs font-semibold text-slate-400">NLETA</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-tight tracking-tight text-[#171247]">
                    THINK LIKE A MACHINE: THE VT EDITION
                  </h3>

                  <p className="mt-2 text-sm font-semibold leading-6 text-orange-600">
                    A thought-provoking journey into Vertical Transportation.
                  </p>

                  <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/70 px-4 py-3">
                    <p className="text-sm font-extrabold leading-6 text-[#171247]">
                      Every User Is My Family Member.
                    </p>
                  </div>

                  {/* Open the book PDF on its dedicated page */}
                  <a
                    href="/book/think-like-a-machine"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5ca5ed] px-4 py-3 text-sm font-bold text-white transition hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
                  >
                    Read Book PDF
                    <span aria-hidden="true">↗</span>
                  </a>

                  <details className="group/details mt-4 border-t border-slate-100 pt-3">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-orange-700 hover:text-orange-900 [&::-webkit-details-marker]:hidden">
                      More details
                      <span className="text-lg leading-none transition-transform group-open/details:rotate-180">⌄</span>
                    </summary>

                    <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                      <p>
                        A thought-provoking journey into the world of Vertical
                        Transportation, exploring the machine, the human and our
                        shared responsibility for safety.
                      </p>
                      <p>
                        Built on real-world industry experience, this book
                        encourages technical awareness, accountability and care—
                        because every user deserves to return home safely.
                      </p>
                      <p className="text-xs font-semibold text-slate-500">
                        NLETA Publication
                      </p>
                    </div>
                  </details>
                </div>
              </article>

              <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-900/10">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#171247] via-sky-500 to-cyan-300" />

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-sky-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-700">
                      International Media
                    </span>
                    <span className="text-xs font-semibold text-slate-400">NLETA</span>
                  </div>

                  <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
                    <img
                      src="/images/ev.jpeg"
                      alt="NLETA industry news and media coverage"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071b2f]/85 via-[#071b2f]/20 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                        Elevator World
                      </p>
                      <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        NLETA in Industry Spotlight
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight text-[#171247] sm:text-3xl">
                    NLETA Featured in Elevator World
                  </h3>

                  <p className="mt-3 text-sm font-semibold leading-6 text-sky-700">
                    NLETA's news reaches the global lift and escalator industry
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    NLETA is pleased to share that its news has appeared in
                    <span className="font-semibold text-[#171247]"> Elevator World</span>,
                    an industry publication serving the vertical transportation
                    community. This feature highlights NLETA's presence in
                    industry conversations and its work across lift and
                    escalator safety, inspection and technical governance.
                  </p>

                  <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
                    <p className="text-sm font-bold leading-6 text-[#171247]">
                      Connecting NLETA's work with readers across the vertical
                      transportation industry.
                    </p>
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-slate-400">
                        Media Coverage · Elevator World
                      </span>
                    </div>
                  </div>
                </div>
              </article>

              {/* =====================================================
                  UPDATE 4: INDUSTRY RECOGNITION
              ===================================================== */}
              <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:shadow-xl hover:shadow-cyan-900/10">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#171247] via-blue-500 to-sky-300" />

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      Industry Update
                    </span>
                    <span className="text-xs font-semibold text-slate-400">NLETA</span>
                  </div>

                  <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100">
                    <img
                      src="/images/ev.jpeg"
                      alt="Vertical transportation engineering and industry update"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071b2f]/85 via-[#071b2f]/20 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                        Industry Recognition
                      </p>
                      <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        NLETA's Work Reaches Industry Readers
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight text-[#171247] sm:text-3xl">
                    NLETA's Work Reaches Industry Readers
                  </h3>

                  <p className="mt-3 text-sm font-semibold leading-6 text-blue-700">
                    A media mention in the vertical transportation sector
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    The Elevator World mention gives industry readers another
                    opportunity to learn about NLETA and its contribution to
                    independent inspection, safety awareness and technical
                    practices in the lift and escalator sector.
                  </p>

                  <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                    <p className="text-sm font-bold leading-6 text-[#171247]">
                      Sharing knowledge, strengthening awareness and supporting
                      safer vertical transportation.
                    </p>
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-slate-400">
                        NLETA · Elevator World Mention
                      </span>
                    </div>
                  </div>
                </div>
              </article>

            </div>
          </div>
        </section>


        {/* =========================================================
            ACCIDENT & INCIDENT REPORTS
        ========================================================= */}
        <section
          id="accidental-report"
          className="relative scroll-mt-24 overflow-hidden bg-[#f4f0e8] py-14 sm:py-16 lg:py-20"
        >
          {/* Background decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#171247]/[0.035] blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-orange-400/[0.05] blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            {/* Section Header */}
            <div className="flex flex-col gap-4 border-b border-slate-300/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1 w-8 rounded-full bg-orange-500" />

                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#171247]/60">
                    Safety &amp; Information
                  </span>
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl lg:text-[34px]">
                  Accident &amp; Incident Reports
                </h2>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Verified accident and incident records published
                  through the NLETA information system.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>

                Live Data
              </div>
            </div>

            {/* Reports */}
            <div className="mt-8">
              <AccidentReportsClient />
            </div>
          </div>
        </section>

        {/* =========================================================
            OFFICIAL NLETA INFORMATION
        ========================================================= */}
        <section className="relative overflow-hidden bg-white py-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#171247]/30 to-transparent"
          />

          <div className="mx-auto max-w-5xl px-6 text-center sm:px-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171247]/5">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6 text-[#171247]"
                aria-hidden="true"
              >
                <path
                  d="M12 3L4 7.5V12C4 16.8 7.4 20.9 12 22C16.6 20.9 20 16.8 20 12V7.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />

                <path
                  d="M9 12L11 14L15 10"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
              Official NLETA Information
            </h2>

            <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-slate-600">
              Accident and incident report records published on this
              page are retrieved from the official NLETA information
              system.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
                Verified Records
              </span>

              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
                Official Data
              </span>

              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
                NLETA
              </span>
            </div>
          </div>
        </section>
      </div>
    );
  }
