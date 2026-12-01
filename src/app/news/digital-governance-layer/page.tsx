export default function DigitalGovernanceLayerPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-800">
      <section className="relative isolate overflow-hidden bg-[#071b2f] px-6 py-16 text-white sm:px-10 sm:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.2),transparent_38%),linear-gradient(180deg,rgba(3,12,24,0.2),rgba(3,12,24,0.8))]"
        />
        <div className="mx-auto max-w-5xl">
          <a href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white">
            <span aria-hidden="true">←</span> Back to News
          </a>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            NLETA · Digital Governance
          </p>
          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Digital Governance Layer: Building a Safe Future for India Via Transparency
          </h1>
          <p className="mt-6 max-w-3xl text-base font-semibold leading-7 text-cyan-100 sm:text-lg">
            Preparing for 2030, toward Viksit Bharat 2047
          </p>
          <p className="mt-5 text-sm text-slate-300">By A.H. Bakshi</p>
        </div>
      </section>

      <article className="mx-auto max-w-5xl px-6 py-10 sm:px-10 sm:py-16">
        <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9">
            India’s lift and escalator industry serves increasingly vertical communities.
            Its sustainability depends on public trust, as much as on technology and
            maintenance. Reducing accidents, passenger entrapment and recurring incidents
            requires connected user awareness, engineering action, competency and
            accountable records. A Digital Governance Layer (DGS) can provide this
            connection.
          </p>
          <p className="mt-5 leading-7 text-slate-600">
            It is intended to support OEMs, annual maintenance contract (AMC) agencies,
            building owners, facility managers and independent inspectors—not replace them.
          </p>
          <div className="mt-8 rounded-2xl border border-teal-100 bg-teal-50 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
              NLETA’s Guiding Framework
            </p>
            <p className="mt-3 text-lg font-extrabold leading-8 text-[#171247] sm:text-2xl">
              ASSESS <span className="text-teal-600">→</span> IMPROVE{" "}
              <span className="text-teal-600">→</span> PROTECT{" "}
              <span className="text-teal-600">→</span> GOVERN{" "}
              <span className="text-teal-600">→</span> SUSTAIN
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Learning From Incidents: Turn Complaints Into Triggers
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              The reported passenger-entrapment incidents at Rewa Railway Station and
              Shimla’s Tutikandi bus terminal remind us that emergency preparedness and
              incident learning must be part of everyday governance. They should prompt
              questions, not premature blame: Were trained responders available? Were
              rescue procedures understood? Could earlier warning signs have prompted action?
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              An entrapment incident is a serious engineering red flag, not a routine
              maintenance call. Releasing passengers addresses the immediate emergency;
              investigating the cause and tracking corrective action are separate
              responsibilities. Reports of vibration, leveling problems, abnormal door
              behavior or recurring shutdowns can be treated as potential triggers and
              routed using predefined criteria for qualified AMC or OEM teams to assess.
            </p>
            <p className="mt-4 font-semibold leading-8 text-[#171247]">
              Capture the trigger, assign responsibility, record the action and verify closure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Five Principles, One Connected Process
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["ASSESS", "Identify risks through user feedback, daily observations, maintenance history and technical records."],
                ["IMPROVE", "Connect defined triggers with corrective action and follow-up."],
                ["PROTECT", "Prioritize passenger safety, rescue readiness and emergency escalation."],
                ["GOVERN", "Connect stakeholders, records and responsibility through a transparent process."],
                ["SUSTAIN", "Build continuity through competency, life-cycle records and continuous improvement."],
              ].map(([name, description]) => (
                <div key={name} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-extrabold tracking-wide text-teal-700">{name}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Build a Safe Lift-Lobby Culture
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Every Residential Welfare Association (RWA), commercial building and Mass
              Rapid Transit System (MRTS) facility can establish simple lift-lobby safety
              practices. Users should report abnormal behavior; designated staff should
              communicate visible concerns; housekeeping should keep access areas clear;
              and weekly operational checks should record abnormalities and unresolved
              observations.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              A trained Quick Response Team (QRT) or designated Lift Safety Supervisor
              can coordinate authorized first-response procedures, maintain records and
              escalate concerns. This role does not replace qualified maintenance
              personnel or independent inspection. Rescue must follow equipment-specific
              procedures and be performed by trained, authorized people.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Supporting OEMs Through Common Governance
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              A DGS is a supporting framework for OEMs and maintenance agencies, not a
              competing service. OEMs have equipment-specific knowledge; AMC agencies
              undertake maintenance and repairs; owners and operators fulfill their
              applicable responsibilities; and independent inspectors provide a separate
              engineering assessment where required.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              “One Nation, One License” can inspire a proposed common governance approach:
              a baseline checklist for shared safety and maintenance fundamentals,
              followed by OEM-specific checkpoints. This is a proposed model—not a claim
              that all machines or legal requirements are identical. Applicable standards
              and OEM instructions remain intact.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              International Lessons and India’s Opportunity
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Singapore, Hong Kong, Germany and the U.K. have different regulatory
              arrangements, but they demonstrate the value of clear responsibilities,
              documented work and independent or competent examination. India can
              consider appropriately mandated third-party inspection as a complement
              to statutory compliance and routine maintenance.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The article refers to the Supreme Court of India judgment in
              <em> M/s Otis Elevator Co. (India) Ltd. v. Rashmi Handa &amp; Others</em>,
              2026 INSC 756, and emphasizes evidence, maintenance history and the
              responsibilities of the parties involved. The lesson is to preserve
              records and establish responsibility through evidence.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Registration Is Not a Formality
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              The article highlights the Uttar Pradesh Lifts and Escalators Act, 2024
              and the importance of completing applicable registration and compliance
              responsibilities without unnecessary delay. It also cites Finland as a
              comparison, where the lift possessor is responsible for maintenance,
              timely repair and periodic inspection.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Competency: Supporting the Industry, Not Displacing It
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Through Skill India-linked training and Employer Connect, NLETA aims to
              develop local technical talent and connect trained candidates with
              industry requirements. Corporate programs can cover working at height,
              general and electrical safety, emergency preparedness, safe work practices,
              technical fundamentals, communication, professional behavior and
              role-specific competency.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The aim is to strengthen—not displace—the existing workforce. Users,
              QRT personnel, owners, facility managers, AMC teams and independent
              inspectors each need role-appropriate skills; no single certificate or
              stakeholder can deliver the complete safety outcome.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
              Preparing for 2030, Toward Viksit Bharat 2047
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              NLETA’s principle “Think Like the Machine” reminds us that equipment
              responds to its design, condition, installation, maintenance and use—not
              commercial disagreements. Engineering reports, complaint histories,
              component records and corrective-action evidence must inform decisions
              throughout an installation’s life.
            </p>
            <p className="mt-4 leading-8 text-slate-600">
              The target is a practical, scalable governance model by 2030, strengthened
              progressively toward Viksit Bharat 2047. Digital governance cannot guarantee
              that every incident will be prevented, but it can help ensure warning signs
              are recognized, responsibilities are visible and lessons are retained.
            </p>
          </section>

          <section className="rounded-3xl bg-[#071b2f] p-7 text-white sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Conclusion</h2>
            <p className="mt-4 leading-8 text-slate-200">
              A safer future depends on transparency becoming everyday engineering
              practice and user trust remaining at the foundation of India’s lift and
              escalator industry.
            </p>
            <p className="mt-6 border-t border-white/15 pt-5 text-sm font-bold text-cyan-200">
              ASSESS → IMPROVE → PROTECT → GOVERN → SUSTAIN
            </p>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#171247]">References</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-600">
              <li>Uttar Pradesh Lifts and Escalators Act, 2024 (India Code).</li>
              <li>M/s Otis Elevator Co. (India) Ltd. v. Rashmi Handa &amp; Others, Supreme Court of India, 2026 INSC 756.</li>
              <li>Singapore Building and Construction Authority — periodic maintenance requirements.</li>
              <li>Hong Kong Electrical and Mechanical Services Department — lift and escalator safety.</li>
              <li>Germany — Betriebssicherheitsverordnung, Annex 2.</li>
              <li>U.K. Health and Safety Executive — thorough examinations and inspections of lifting equipment.</li>
              <li>Finnish Safety and Chemicals Agency (Tukes) — responsibilities of the lift possessor.</li>
              <li>Rewa Railway Station incident report — Amar Ujala.</li>
              <li>Shimla Tutikandi bus terminal incident report — Dainik Jagran.</li>
            </ol>
          </section>

          <div className="border-t border-slate-200 pt-6">
            <a href="/news" className="inline-flex items-center gap-2 rounded-full bg-[#a5a0d0] px-6 py-3 text-sm font-bold text-white transition hover:bg-cyan-600">
              <span aria-hidden="true">←</span> Back to News &amp; Updates
            </a>
          </div>
        </div>
      </article>
    </main>
  );
}
