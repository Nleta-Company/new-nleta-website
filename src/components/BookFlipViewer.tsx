"use client";

import dynamic from "next/dynamic";
import type React from "react";
import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
} from "react";

const FlipBook = dynamic(() => import("react-pageflip"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] items-center justify-center rounded-2xl bg-white text-sm font-medium text-slate-500 shadow-sm">
      Preparing your book…
    </div>
  ),
}) as React.ComponentType<any>;

type BookPageProps = {
  image: string;
  pageNumber: number;
};

const BookPage = forwardRef<HTMLDivElement, BookPageProps>(
  ({ image, pageNumber }, ref) => (
    <div
      ref={ref}
      className="relative h-full w-full overflow-hidden bg-[#fffdf7]"
      data-density="soft"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/[0.06] via-transparent to-black/[0.025]" />
      <img
        src={image}
        alt={`Book page ${pageNumber}`}
        className="relative h-full w-full select-none object-contain"
        draggable={false}
      />
      <span className="absolute bottom-3 right-5 text-[10px] text-slate-400">
        {pageNumber}
      </span>
    </div>
  ),
);
BookPage.displayName = "BookPage";


type BookFlipViewerProps = {
  pdfUrl: string;
};

const BOOK_CACHE_DB = "nleta-book-pages-v2";
const BOOK_CACHE_STORE = "rendered-pages";

function openBookCache(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(BOOK_CACHE_DB, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(BOOK_CACHE_STORE)) {
        db.createObjectStore(BOOK_CACHE_STORE, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readCachedBook(pdfUrl: string): Promise<string[] | null> {
  try {
    const db = await openBookCache();

    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(BOOK_CACHE_STORE, "readonly");
      const store = transaction.objectStore(BOOK_CACHE_STORE);
      const request = store.get(`${pdfUrl}::meta`);

      request.onsuccess = async () => {
        const meta = request.result as { pageCount?: number } | undefined;
        if (!meta?.pageCount) {
          db.close();
          resolve(null);
          return;
        }

        const pageRequests = Array.from({ length: meta.pageCount }, (_, index) =>
          store.get(`${pdfUrl}::${index + 1}`),
        );

        try {
          const records = await Promise.all(
            pageRequests.map(
              (pageRequest) =>
                new Promise<{ image?: string } | undefined>((res, rej) => {
                  pageRequest.onsuccess = () => res(pageRequest.result);
                  pageRequest.onerror = () => rej(pageRequest.error);
                }),
            ),
          );

          db.close();
          if (records.some((record) => !record?.image)) {
            resolve(null);
            return;
          }

          resolve(records.map((record) => record!.image!));
        } catch (error) {
          db.close();
          reject(error);
        }
      };

      request.onerror = () => {
        db.close();
        reject(request.error);
      };
    });
  } catch {
    return null;
  }
}

async function cacheBookPages(
  pdfUrl: string,
  images: string[],
): Promise<void> {
  try {
    const db = await openBookCache();

    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(BOOK_CACHE_STORE, "readwrite");
      const store = transaction.objectStore(BOOK_CACHE_STORE);

      images.forEach((image, index) => {
        store.put({
          id: `${pdfUrl}::${index + 1}`,
          image,
        });
      });

      store.put({
        id: `${pdfUrl}::meta`,
        pageCount: images.length,
      });

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });

    db.close();
  } catch (error) {
    // Cache is an optimization only. The book should still work if storage is full.
    console.warn("Could not cache book pages:", error);
  }
}

export default function BookFlipViewer({ pdfUrl }: BookFlipViewerProps) {
  const [pages, setPages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dimensions, setDimensions] = useState({ width: 380, height: 540 });
  const [currentPage, setCurrentPage] = useState(1);

  const pageNumbers = useMemo(
    () => pages.map((_, index) => index + 1),
    [pages],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadPdf() {
      try {
        setLoading(true);
        setError("");

        // On repeat visits, use the rendered pages saved in IndexedDB.
        const cachedPages = await readCachedBook(pdfUrl);
        if (cancelled) return;

        if (cachedPages?.length) {
          setPages(cachedPages);
          setLoading(false);
          return;
        }

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const pdf = await pdfjs.getDocument({ url: pdfUrl }).promise;
        const renderedPages: string[] = [];

        for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
          if (cancelled) return;

          const page = await pdf.getPage(pageNumber);
          // Render above display size so text remains crisp when the page is enlarged.
          // 1.6x is a quality/performance balance for the flipbook.
          const viewport = page.getViewport({ scale: 1.6 });
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");

          if (!context) {
            throw new Error("Could not prepare the page canvas.");
          }

          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);

          await page.render({
            canvas,
            canvasContext: context,
            viewport,
          }).promise;

          const image = canvas.toDataURL("image/jpeg", 0.94);
          renderedPages.push(image);

          page.cleanup();
          canvas.width = 0;
          canvas.height = 0;
        }

        if (!cancelled) {
          setPages(renderedPages);
          // Save the complete set in the background so it does not delay opening.
          void cacheBookPages(pdfUrl, renderedPages);
        }
      } catch (err) {
        console.error("Book PDF render error:", err);
        if (!cancelled) {
          setError(
            "Book preview could not be loaded. Please check that the PDF file is available.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadPdf();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl]);

  useEffect(() => {
    function updateSize() {
      const availableWidth = Math.min(window.innerWidth - 32, 900);
      const pageWidth = Math.max(260, Math.floor(availableWidth / 2));
      const pageHeight = Math.floor(pageWidth * 1.414);
      setDimensions({ width: pageWidth, height: pageHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (loading) {
    return (
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#071b2f] shadow-xl">
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
          <p className="text-xs font-semibold text-cyan-100">
            THINK LIKE A MACHINE: THE VT EDITION
          </p>
          <span className="text-[11px] text-white/70">Opening book…</span>
        </div>

        <div className="relative flex min-h-[420px] items-center justify-center bg-gradient-to-br from-slate-100 to-slate-300 p-5 sm:p-8">
          <img
            src="/images/cover.jpeg"
            alt="Think Like a Machine book cover"
            fetchPriority="high"
            decoding="async"
            className="max-h-[560px] w-auto max-w-full rounded-sm object-contain shadow-2xl"
          />
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#071b2f]/90 px-4 py-2 text-xs font-medium text-white shadow-lg">
            <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Loading page-turn experience…
          </div>
        </div>
      </div>
    );
  }

  if (error || pages.length === 0) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
        <p className="text-sm font-semibold text-amber-900">
          {error || "No pages found in the PDF."}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-[#071b2f] px-4 py-3 text-white">
        <p className="text-xs font-semibold text-cyan-100">
          Drag a page corner or use the arrows to turn pages
        </p>
        <p className="text-xs font-bold tabular-nums">
          Page {currentPage} / {pages.length}
        </p>
      </div>

      <div className="flex min-h-[420px] items-center justify-center overflow-hidden rounded-b-2xl bg-gradient-to-br from-slate-200 to-slate-300 px-2 py-6 sm:px-5">
        <FlipBook
          width={dimensions.width}
          height={dimensions.height}
          size="fixed"
          minWidth={260}
          maxWidth={450}
          minHeight={367}
          maxHeight={636}
          showCover={true}
          usePortrait={true}
          mobileScrollSupport={true}
          drawShadow={true}
          maxShadowOpacity={0.45}
          flippingTime={850}
          startPage={0}
          autoSize={true}
          className="book-flip-shadow"
          onFlip={(event: { data: number }) =>
            setCurrentPage(Math.min(event.data + 1, pages.length))
          }
        >
          {pages.map((image, index) => (
            <BookPage
              key={index}
              image={image}
              pageNumber={pageNumbers[index]}
            />
          ))}
        </FlipBook>
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        Turn pages interactively • {pages.length} pages
      </p>
    </div>
  );
}
