import React, { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X, ZoomIn } from 'lucide-react';

// Each entry uses one combined before-and-after image from public/before_after/.
const featuredResults = [
  {
    title: 'Nano Brows',
    image: '/before_after/Nano-Brows.JPEG',
    alt: 'Client brows before and after Nano Brows, shown top and bottom.',
  },
  {
    title: 'Client Result 2',
    image: '/before_after/featured-02.JPEG',
    alt: 'Before and after comparison for the second featured client.',
  },
  {
    title: 'Client Result 3',
    image: '/before_after/featured-03.JPEG',
    alt: 'Before and after comparison for the third featured client.',
  },
];

const arrowButton = 'grid h-11 w-11 place-items-center rounded-full border border-[#e2ceac] bg-white text-[#1e3a5f] transition-colors hover:bg-[#f3e3c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a5f] disabled:cursor-default disabled:opacity-40';

export default function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedResult, setSelectedResult] = useState(null);
  const gallery = useRef(null);
  const preview = useRef(null);
  const reduceMotion = useReducedMotion();
  const headingId = useId();
  const previewTitleId = useId();

  function scrollToResult(index) {
    const container = gallery.current;
    const target = container?.children[index];
    if (!target) return;

    container.scrollTo({
      left: target.offsetLeft - container.children[0].offsetLeft,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  function syncActiveResult(event) {
    const container = event.currentTarget;
    const first = container.children[0];
    const second = container.children[1];
    if (!first || !second) return;

    const step = second.offsetLeft - first.offsetLeft;
    if (step <= 0) return;

    setActiveIndex(Math.min(featuredResults.length - 1, Math.max(0, Math.round(container.scrollLeft / step))));
  }

  function openPreview(result) {
    const dialog = preview.current;
    if (!dialog || dialog.open) return;

    setSelectedResult(result);
    dialog.showModal();
  }

  return (
    <section className="bg-[#fef5ed] py-14 sm:py-20" aria-labelledby={headingId}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
          className="mb-7 text-center sm:mb-10"
        >
          <h2 id={headingId} className="text-4xl font-bold tracking-tight text-[#1e3a5f] lg:text-5xl">
            Before &amp; After
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-700">
            Explore real client results from Brow Crush.
          </p>
        </motion.div>

        <div
          ref={gallery}
          onScroll={syncActiveResult}
          className="relative grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto pb-2 md:grid-flow-row md:auto-cols-auto md:grid-cols-3 md:gap-6 md:overflow-visible"
        >
          {featuredResults.map((result, index) => (
            <motion.figure
              key={result.image}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.08 }}
              className="m-0 min-w-0 snap-start overflow-hidden rounded-2xl border border-[#eadecc] bg-white shadow-sm"
            >
              <div className="aspect-[4/5] bg-[#f5f0e8]">
                <img
                  src={result.image}
                  alt={result.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-contain"
                />
              </div>
              <figcaption className="flex min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2 sm:px-5">
                <span className="font-semibold text-[#1e3a5f]">{result.title}</span>
                <button
                  type="button"
                  aria-label={`View result for ${result.title}`}
                  onClick={() => openPreview(result)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-[#1e3a5f] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <ZoomIn size={16} aria-hidden="true" />
                  View result
                </button>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            aria-label="Previous result"
            disabled={activeIndex === 0}
            onClick={() => scrollToResult(activeIndex - 1)}
            className={arrowButton}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <span aria-live="polite" className="min-w-[3.5rem] text-center text-sm font-semibold text-[#1e3a5f]">
            {activeIndex + 1} / {featuredResults.length}
          </span>
          <button
            type="button"
            aria-label="Next result"
            disabled={activeIndex === featuredResults.length - 1}
            onClick={() => scrollToResult(activeIndex + 1)}
            className={arrowButton}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>

        <dialog
          ref={preview}
          aria-labelledby={previewTitleId}
          onClose={() => setSelectedResult(null)}
          className="m-auto w-[calc(100%_-_2rem)] max-w-3xl overflow-auto rounded-2xl bg-white p-3 shadow-xl backdrop:bg-black/75 sm:p-5"
        >
          <div className="mb-2 flex items-center justify-between gap-3">
            <h3 id={previewTitleId} className="pl-1 font-bold text-[#1e3a5f]">
              {selectedResult?.title || 'Before and after result'}
            </h3>
            <form method="dialog">
              <button type="submit" aria-label="Close result" className={arrowButton}>
                <X size={19} aria-hidden="true" />
              </button>
            </form>
          </div>
          {selectedResult && (
            <img
              src={selectedResult.image}
              alt={selectedResult.alt}
              className="block max-h-[75dvh] w-full rounded-xl bg-[#f5f0e8] object-contain"
            />
          )}
        </dialog>
      </div>
    </section>
  );
}
