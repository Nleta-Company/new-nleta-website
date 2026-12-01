import type { ReactNode } from "react";

export default function BeyondMaintenancePage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#071b2f] px-6 py-16 text-white sm:px-10 sm:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_38%),linear-gradient(180deg,rgba(3,12,24,0.2),rgba(3,12,24,0.8))]"
        />
        <div className="mx-auto max-w-5xl">
          <a
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white"
          >
            <span aria-hidden="true">←</span> Back to News
          </a>

          <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            Elevator World · Readers’ Platform
          </p>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Beyond Maintenance: Bridging the Trust Gap in India’s Lift,
            Escalator and Moving Walk Industry
          </h1>

          <p className="mt-6 max-w-3xl text-base font-semibold leading-7 text-cyan-100 sm:text-lg">
            Technical Inspection · User Awareness · Record Management ·
            Competency Development
          </p>

          <p className="mt-5 text-sm text-slate-300">
            Readers’ Platform · By A.H. Bakshi
          </p>
        </div>
      </section>

      {/* ARTICLE */}
      <article className="mx-auto max-w-5xl px-6 py-10 sm:px-10 sm:py-16">
        {/* INTRODUCTION */}
        <section className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
            Introduction
          </p>
          <p className="mt-4 text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9">
            India’s lift, escalator and moving walk industry has entered a
            defining phase of its evolution. These systems are no longer premium
            conveniences—they are essential public infrastructure serving
            residential societies, hospitals, airports, metro systems, railway
            stations and commercial buildings.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Every day, millions of passengers place their trust in these systems
            without ever seeing the engineering discipline that keeps them safe.
            After working across the complete life cycle of this industry—from
            OEM operations and field service to technical inspection and
            international prototype evaluation—one enduring conclusion remains:
            a lift, escalator or moving walk is not merely a machine; it is a
            public trust entrusted with human life.
          </p>
          <div className="mt-7 rounded-2xl border-l-4 border-cyan-500 bg-cyan-50 px-6 py-5">
            <p className="text-lg font-bold leading-7 text-[#171247]">
              “Every User Is My Family Member.”
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The future of the industry depends on an engineering culture where
              safety is transparent, evidence-based and jointly owned by every
              stakeholder.
            </p>
          </div>
        </section>

        {/* TRUST GAP */}
        <section className="mt-10">
          <SectionHeading>The Current Industry Challenge: The Service-Side Trust Gap</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The greatest challenge facing today’s industry is not technology—it
            is trust. Service engineers often identify genuine safety concerns
            requiring corrective action or modernization. At the same time,
            many lift owners find it difficult to distinguish between routine
            maintenance, safety-critical repairs and long-term asset management.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            As a result, technically justified recommendations may sometimes be
            perceived as commercial proposals rather than engineering
            necessities. This communication gap can lead to delayed decisions,
            weakened confidence and increased safety risk.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            This is not an OEM, annual maintenance contract (AMC) or customer
            issue alone. It is an industry-wide engineering communication
            challenge that needs a common technical language built on documented
            evidence rather than assumptions.
          </p>
        </section>

        {/* MAINTENANCE VS INSPECTION */}
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <SectionHeading>Maintenance and Technical Inspection Are Different</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            One of the most common misconceptions is that a maintained lift is
            automatically a safe lift. From an engineering perspective, these
            are two different objectives.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-[#171247] text-white">
                  <th className="border border-slate-300 px-4 py-3 font-bold">Maintenance</th>
                  <th className="border border-slate-300 px-4 py-3 font-bold">Technical Inspection</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Preserves operational reliability", "Verifies safety integrity"],
                  ["Routine servicing", "Independent engineering evaluation"],
                  ["Corrects operational defects", "Identifies risks and remaining service life"],
                  ["Focuses on availability", "Supports life-cycle safety decisions"],
                ].map(([maintenance, inspection]) => (
                  <tr key={maintenance} className="odd:bg-slate-50">
                    <td className="border border-slate-200 px-4 py-3 text-slate-700">{maintenance}</td>
                    <td className="border border-slate-200 px-4 py-3 text-slate-700">{inspection}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Maintenance answers</p>
              <p className="mt-2 font-semibold leading-6 text-[#171247]">
                Is the equipment operating?
              </p>
            </div>
            <div className="rounded-xl bg-cyan-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-700">Technical inspection answers</p>
              <p className="mt-2 font-semibold leading-6 text-[#171247]">
                Is the equipment still safe to continue operating?
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-8 text-slate-600">
            As thousands of Indian installations enter their third decades of
            service, independent technical evaluation becomes essential for
            responsible asset management.
          </p>
        </section>

        {/* GLOBAL PRACTICE */}
        <section className="mt-10">
          <SectionHeading>Global Engineering Practice</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The article notes that engineering practice in countries including
            the U.K., Germany, Italy, Spain, Singapore and the Netherlands
            includes periodic independent third-party inspection alongside
            routine maintenance. Although inspection frequency varies between
            jurisdictions, the underlying principle remains:
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#171247] p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-300">Maintenance</p>
              <p className="mt-2 text-lg font-bold">Preserves operation.</p>
            </div>
            <div className="rounded-2xl bg-cyan-700 p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-100">Independent inspection</p>
              <p className="mt-2 text-lg font-bold">Validates safety.</p>
            </div>
          </div>
          <p className="mt-5 text-base leading-8 text-slate-600">
            India’s rapidly expanding infrastructure presents an opportunity to
            strengthen this engineering approach through transparent inspection
            methodology, documented records and accountable decision-making.
          </p>
        </section>

        {/* DLA */}
        <section className="mt-10">
          <SectionHeading>Design-Life Assessment: Evidence Before Replacement</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Modernization should never begin with a quotation—it should begin
            with an engineering assessment. A structured Design-Life Assessment
            (DLA) evaluates structural integrity, safety devices, controller
            obsolescence and actual usage against the original design duty
            cycle.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Its objective is not unnecessary replacement; it is to identify the
            minimum technically responsible intervention required to preserve
            safety throughout the equipment’s life cycle. When inspection
            records support these decisions, modernization becomes an
            evidence-based engineering process instead of a commercial debate.
          </p>
        </section>

        {/* COMPETENCY */}
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <SectionHeading>Competency Development: Building Industry-Ready Professionals</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            A significant challenge facing the sector is the availability of
            industry-ready technical manpower. Lift and escalator servicing is
            a specialized mobile electromechanical profession requiring
            continuous travel, emergency response, troubleshooting under
            pressure, customer communication, behavioral discipline and
            adherence to safety protocols.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The article describes NLETA’s work within the Skill India Mission
            framework to bridge education and field engineering through
            competency-based professional development.
          </p>
          <p className="mt-6 font-bold text-[#171247]">The training ecosystem integrates:</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              "Fundamentals of lift and escalator engineering",
              "Controller logic and simulation",
              "Technical inspection methodology",
              "Safety standards and documentation",
              "Root cause and failure analysis",
              "Soft skills and behavioral development",
              "Professional ethics and customer communication",
              "Emergency response protocols",
              "Structured on-the-job training",
            ].map((item) => (
              <li key={item} className="flex gap-3 rounded-lg bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
                <span className="mt-0.5 font-bold text-cyan-700">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base leading-8 text-slate-600">
            The objective is not merely to certify candidates, but to develop
            responsible professionals who are mentally, technically and ethically
            prepared before entering the workforce.
          </p>
        </section>

        {/* USER AWARENESS */}
        <section className="mt-10">
          <SectionHeading>User Awareness: The Most Undervalued Safety System</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Technology alone cannot eliminate accidents. Human behavior
            frequently determines outcomes. Preventable incidents can involve
            unsafe practices such as obstructing lift doors, ignoring recurring
            abnormalities or attempting unauthorized rescue during emergencies.
            Children and elderly passengers can be particularly vulnerable when
            safety awareness is absent.
          </p>
          <div className="mt-5 rounded-2xl border-l-4 border-orange-500 bg-orange-50 px-6 py-5">
            <p className="text-lg font-bold text-[#171247]">
              Every service visit should become a Safety Awareness Visit.
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Engineering protects systems; awareness protects people.
            </p>
          </div>
          <p className="mt-5 text-base leading-8 text-slate-600">
            A technician who explains emergency procedures, reporting protocols
            and responsible passenger behavior contributes more than maintenance
            alone.
          </p>
        </section>

        {/* RECORD MANAGEMENT */}
        <section className="mt-10">
          <SectionHeading>Record Management: The Engineering Memory of Every Asset</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Engineering decisions should never depend upon memory—they should
            depend upon documented evidence. Many installations continue
            operating without complete inspection histories, component
            replacement records, modernization recommendations or documented
            closure of previous non-compliances. When service personnel change,
            valuable engineering knowledge can be lost.
          </p>
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="font-bold text-[#171247]">A robust record management framework should preserve:</p>
            <ul className="mt-4 space-y-3">
              {[
                "Periodic technical inspection reports",
                "Safety observations and risk classification",
                "Corrective and preventive actions",
                "Component life-cycle history",
                "Modernization recommendations",
                "Compliance closure documentation",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <span className="font-bold text-cyan-700">◆</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Good documentation is not paperwork—it is the technical memory of
            every asset throughout its operational life.
          </p>
        </section>

        {/* GOVERNANCE */}
        <section className="mt-10">
          <SectionHeading>Engineering Governance: A Shared Responsibility</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The article refers to a Supreme Court of India judgment in{" "}
            <em>Otis Elevator Co. (India) Ltd. v. Rashmi Handa &amp; Others</em>{" "}
            and emphasizes the principle that public safety is a shared
            responsibility.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Technical evidence, maintenance history and documented engineering
            records are important in determining safety accountability.
            Manufacturers, service providers, building owners, inspection
            records and technical evidence all have interconnected roles in
            safety governance.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            NLETA does not seek to replace OEMs, AMC organizations or regulatory
            authorities. Its role is to strengthen engineering dialogue between
            industry, professionals and society through globally aligned
            inspection methodologies, competency standards and documented
            engineering governance.
          </p>
        </section>

        {/* VISION 2047 */}
        <section className="mt-10 rounded-3xl bg-[#071b2f] p-7 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            Vision 2047
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            Engineering Our Contribution to Viksit Bharat
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-200">
            As India advances toward Viksit Bharat 2047, public infrastructure
            will be measured not only by its scale, but also by its safety and
            reliability. Smart cities, metro networks, railway infrastructure
            and high-rise developments require an equally strong engineering
            ecosystem.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-200">
            For NLETA, Viksit Bharat 2047 is an engineering responsibility:
            strengthening India’s lift, escalator and moving walk ecosystem
            through technical inspection, competency development, user awareness
            and transparent record management.
          </p>
          <p className="mt-6 border-t border-white/15 pt-5 text-lg font-bold text-cyan-200">
            A developed nation is built upon developed engineering practices.
          </p>
        </section>

        {/* CONCLUSION */}
        <section className="mt-10">
          <SectionHeading>Conclusion</SectionHeading>
          <p className="mt-4 text-base leading-8 text-slate-600">
            India already possesses world-class manufacturing capability and
            exceptional engineering talent. The next milestone for the lift,
            escalator and moving walk industry is greater public confidence.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            That confidence will be achieved when maintenance is strengthened
            by technical inspection, users understand their role in safety,
            engineering truth is preserved through record management and
            competent professionals enter the industry fully prepared for their
            responsibilities.
          </p>
          <div className="mt-6 rounded-2xl border border-cyan-100 bg-cyan-50 px-6 py-5">
            <p className="text-lg font-bold leading-7 text-[#171247]">
              Every safe passenger journey begins long before someone presses
              the call button. It begins with an informed engineering decision.
            </p>
          </div>
        </section>

        {/* ORIGINAL ARTICLE & MAGAZINE LINKS */}
        <section className="mt-10 rounded-3xl border border-cyan-100 bg-white p-6 shadow-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">
            Read More
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
            Read the Original Article &amp; Magazine
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            This webpage presents selected content from the article in a
            reader-friendly format. For the complete original article, magazine
            edition and further details, please visit Elevator World India.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a
              href="https://elevatorworldindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-cyan-500 hover:bg-cyan-50"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-700">
                Official Magazine Website
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#171247]">
                Elevator World India
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Visit the magazine website to explore industry articles,
                publications and magazine information.
              </p>
              <span className="mt-4 inline-flex text-sm font-bold text-cyan-800 group-hover:text-[#171247]">
                Visit Website ↗
              </span>
            </a>

            <a
              href="https://elevatorworld.com/issue/india-september-october-2026-issue/#elevator-world-india-september-october-2026-digital-magazine/79"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-cyan-500 hover:bg-cyan-50"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-700">
                Magazine Access
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#171247]">
                Subscribe to Elevator World India
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Visit the magazine subscription page for access and subscription
                information.
              </p>
              <span className="mt-4 inline-flex text-sm font-bold text-cyan-800 group-hover:text-[#171247]">
                Magazine Details ↗
              </span>
            </a>
          </div>

          <p className="mt-5 text-xs leading-5 text-slate-500">
            If you have the direct Elevator World article or issue URL, replace
            the first link with that exact URL so readers can open this specific
            article directly.
          </p>
        </section>

        {/* REFERENCES */}
        <section className="mt-10 border-t border-slate-200 pt-8">
          <SectionHeading>References</SectionHeading>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-600">
            <li>
              Otis Elevator Co. (India) Ltd. v. Rashmi Handa &amp; Others,
              Supreme Court of India (referenced in the article).
            </li>
            <li>National Building Code of India (NBC 2016), Part 8 – Building Services (Lifts &amp; Escalators).</li>
            <li>Bureau of Indian Standards (BIS): IS 17900 – Safety Requirements for Lifts &amp; Escalators and applicable EN-81/115 family standards.</li>
            <li>ISO 8100 Series.</li>
          </ol>
          
        </section>

        {/* BACK LINK */}
        <div className="mt-12 border-t border-slate-200 pt-6">
          <a
            href="/news"
            className="inline-flex items-center gap-2 rounded-full bg-[#9b92e3] px-6 py-3 text-sm font-bold text-white transition hover:bg-cyan-600"
          >
            <span aria-hidden="true">←</span> Back to News &amp; Updates
          </a>
        </div>
      </article>
    </main>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-[#171247] sm:text-3xl">
      {children}
    </h2>
  );
}
