import Link from "next/link";
import BookFlipViewer from "@/components/BookFlipViewer";

export const metadata = {
  title: "Think Like a Machine: The VT Edition | NLETA",
  description:
    "Discover Think Like a Machine: The VT Edition, a book on Vertical Transportation, technical awareness and safety.",
};

// Set this to the confirmed selling price when finalized.
// Keep null until the price and payment process are configured.
const BOOK_PRICE_INR: number | null = null;

const bookHighlights = [
  "Vertical Transportation through a machine-and-human perspective",
  "Technical awareness and safety responsibility",
  "Real-world industry experience and practical insights",
  "A culture of accountability and care",
];

export default function ThinkLikeAMachineBookPage() {
  const priceIsSet = BOOK_PRICE_INR !== null;

  return (
    <main className="min-h-screen bg-[#f5f8fc] text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071b2f] text-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
          <div className="mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 shadow-2xl shadow-black/30">
              <img
                src="/images/cover.jpeg"
                alt="Think Like a Machine: The VT Edition book cover"
                className="mx-auto max-h-[480px] w-full rounded-xl object-contain"
                fetchPriority="high"
              />
            </div>
          </div>

          <div>
            <p className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
              NLETA Publication
            </p>
            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              THINK LIKE A MACHINE:
              <span className="mt-2 block text-cyan-300">THE VT EDITION</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              A thought-provoking journey into Vertical Transportation,
              exploring the machine, the human and our shared responsibility
              for safety.
            </p>

            <div className="mt-7 rounded-xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="text-sm font-semibold text-cyan-200">
                Every User Is My Family Member.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="rounded-xl bg-white px-5 py-3 text-[#071b2f]">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Book Price
                </p>
                <p className="mt-1 text-2xl font-extrabold">
                  {priceIsSet
                    ? `₹${BOOK_PRICE_INR!.toLocaleString("en-IN")}`
                    : "Coming soon"}
                </p>
              </div>

              <button
                type="button"
                disabled={!priceIsSet}
                className="rounded-xl bg-cyan-500 px-6 py-4 text-sm font-bold text-[#071b2f] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-500 disabled:text-slate-200"
                aria-label="Book purchase will be available after pricing and payment are configured"
              >
                {priceIsSet ? "Buy the Book" : "Purchase Available Soon"}
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Pricing and secure purchase options will be announced soon.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">
              About the Book
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#171247] sm:text-3xl">
              A new way to think about Vertical Transportation
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
              Built on real-world industry experience, this book encourages a
              culture of technical awareness, accountability and care. It
              explores how the machine, the people who work with it and the
              people who use it are connected by a shared responsibility for
              safety—because every user deserves to return home safely.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">
              Inside the Book
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#171247]">
              Key themes
            </h2>
            <ul className="mt-5 space-y-3">
              {bookHighlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive page-turning book */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="mb-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-700">
              Read the Book
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#171247] sm:text-3xl">
              Turn the pages
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Read the publication in an interactive book view. Drag a page
              corner or tap the page edge to move forward and backward.
            </p>
          </div>

          <BookFlipViewer pdfUrl="/books/Book.pdf" />
        </div>
      </section>

      {/* Purchase information */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="rounded-2xl bg-[#071b2f] px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
                NLETA Publication
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Every User Is My Family Member.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Book pricing and purchase access will be announced by NLETA.
              </p>
            </div>
            <Link
              href="/news"
              className="inline-flex w-fit shrink-0 rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-cyan-300 hover:text-cyan-200"
            >
              ← Back to News
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
