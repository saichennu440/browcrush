// hi
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 'pmu',
    title: 'Semi-Permanent Makeup',
    image: '/Semi_Permanent_Makeup/micro blading.jpg',
    topics: 'Microblading, ombré and nano brows, lip blush, lip neutralisation, eyeliner and cheek blush.',
  },
  {
    id: 'lamination',
    title: 'Brows & Lashes',
    image: '/laminations and lashes/Lash lift.jpg',
    topics: 'Brow mapping, lamination and tint, plus lash lifts, tints and extensions.',
  },
  {
    id: 'paramedical',
    title: 'Paramedical Pigmentation',
    image: '/Para medical/Scalp Micro Pigmentation.jpg',
    topics: 'Scar and stretch mark camouflage, vitiligo camouflage and scalp micropigmentation.',
  },
  {
    id: 'facials',
    title: 'Skin & Facials',
    image: '/Facials/Hydra Facial.jpg',
    topics: 'Radiance Detox, Dermaglow Detox, Korean Glass Glow Microinfuse, CC Glow and Hydra Facial.',
  },
  {
    id: 'nails',
    title: 'Nail Artistry',
    image: '/Nails/Nail Art Per Finger.jpg',
    topics: 'Manicures, acrylic and gel extensions, nail art, overlays, refills and removal.',
  },
];

const videos = [
  { title: 'Makeup Training · Day 1', file: 'MAKE-UP DAY-1.MP4' },
  { title: 'Training · Day 2', file: 'DAY-2 REEL-1.MP4' },
  { title: 'Training · Days 3 & 4', file: 'DAY-3-4 FIN.MP4' },
  { title: 'Training Highlights', file: 'Video-60888.MP4' },
];

const questions = [
  {
    question: 'Can I enquire about one specific technique?',
    answer: 'Yes. Mention the technique you want to learn when you message Brow Crush.',
  },
  {
    question: 'How do I get the fees, syllabus and batch dates?',
    answer: 'Send us a WhatsApp message with the training area you’re interested in and ask for the current details.',
  },
];

function EnquiryLink({ children, course }) {
  const message = course
    ? `Hi Brow Crush! I’m interested in ${course} training. Could you share the syllabus, fees and upcoming batch dates?`
    : 'Hi Brow Crush! Could you share your training options and upcoming batch dates?';

  return (
    <a
      className="bct-button"
      href={`https://wa.me/917331165674?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function useStudentPhotos() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPhotos() {
      try {
        const response = await fetch('/training/media.json', {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data = await response.json();
        if (!controller.signal.aborted && Array.isArray(data?.photos)) {
          setPhotos(data.photos.filter(photo => typeof photo?.src === 'string' && photo.src.trim()));
        }
      } catch {
        // Keep the photo fallback visible if the manifest is unavailable.
      }
    }

    loadPhotos();
    return () => controller.abort();
  }, []);

  return photos;
}

function StudentMarquee({ photos }) {
  const [paused, setPaused] = useState(false);
  const minimumTiles = 12;
  const repeatCount = photos.length ? Math.ceil(minimumTiles / photos.length) : 0;
  const strip = Array.from({ length: repeatCount }, () => photos).flat();

  return (
    <section className="bct-section" aria-labelledby="bct-students">
      <div className="bct-wrap bct-row" data-reveal>
        <h2 id="bct-students">Meet our students</h2>

        {photos.length > 1 && (
          <button
            type="button"
            className="bct-toggle"
            onClick={() => setPaused(previous => !previous)}
          >
            {paused ? 'Resume photos' : 'Pause photos'}
          </button>
        )}
      </div>

      {photos.length > 0 ? (
        <div
          className="bct-marquee"
          data-still={paused || photos.length === 1}
          role="region"
          aria-label="Student photos"
          tabIndex={0}
          data-reveal
        >
          <div className="bct-track" style={{ '--duration': `${strip.length * 4}s` }}>
            {[0, 1].map(copy => (
              <ul key={copy} className="bct-strip" aria-hidden={copy === 1 ? true : undefined}>
                {strip.map((photo, index) => {
                  const repeated = copy === 1 || index >= photos.length;

                  return (
                    <li key={index} data-repeat={repeated} aria-hidden={repeated ? true : undefined}>
                      <img
                        src={photo.src}
                        alt={repeated ? '' : photo.alt || `Brow Crush training photo ${index + 1}`}
                        loading={copy === 0 && index < 5 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      ) : (
        <p className="bct-wrap bct-muted">Student photos coming soon.</p>
      )}
    </section>
  );
}

function VideoCard({ video, index }) {
  const [failed, setFailed] = useState(false);

  function pauseOtherVideos(event) {
    const player = event.currentTarget;
    player.closest('.bct-video-grid')?.querySelectorAll('video').forEach(other => {
      if (other !== player) other.pause();
    });
  }

  return (
    <figure className="bct-video-card" data-reveal style={{ '--delay': `${index * 90}ms` }}>
      {failed ? (
        <div className="bct-video-fallback" role="status">This video could not load.</div>
      ) : (
        <video
          src={`/training/videos/${encodeURIComponent(video.file)}`}
          aria-label={video.title}
          controls
          playsInline
          preload="metadata"
          onPlay={pauseOtherVideos}
          onError={() => setFailed(true)}
        />
      )}
      <figcaption>{video.title}</figcaption>
    </figure>
  );
}

export default function Trainings() {
  const page = useRef(null);
  const photos = useStudentPhotos();
  const [selected, setSelected] = useState(0);
  const course = courses[selected];
  const hasPhotos = photos.length > 0;

  useEffect(() => {
    const root = page.current;
    if (!root || !('IntersectionObserver' in window)) return;

    const elements = root.querySelectorAll('[data-reveal]:not([data-visible])');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-visible', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });

    root.classList.add('bct-scroll-ready');
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [hasPhotos]);

  return (
    <main className="bct-page" ref={page}>
      <style>{styles}</style>

      <section className="bct-section bct-hero">
        <div className="bct-wrap">
          <div className="bct-intro" data-reveal>
            <p className="bct-label">Brow Crush Studio</p>
            <h1>Find your craft <em>in beauty.</em></h1>
            <p>Professional training in permanent makeup, brows and lashes, paramedical pigmentation, skin and nails.</p>
            <div className="bct-actions">
              <EnquiryLink>Ask about training</EnquiryLink>
              <a className="bct-text-link" href="#training-courses">Explore training ↓</a>
            </div>
          </div>

          <div className="bct-hero-grid">
            {courses.map((item, index) => (
              <Link
                key={item.id}
                to={`/Services?category=${item.id}`}
                className="bct-service-card"
                data-reveal
                style={{ '--delay': `${index * 85}ms` }}
              >
                <img src={item.image} alt="" />
                <span>{item.title} <b aria-hidden="true">↗</b></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="training-courses" className="bct-section bct-wash">
        <div className="bct-wrap">
          <h2 data-reveal>What would you like to learn?</h2>
          <div className="bct-tabs" aria-label="Training areas" data-reveal>
            {courses.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === selected}
                aria-controls="bct-course"
                onClick={() => setSelected(index)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div id="bct-course" className="bct-course" data-reveal>
            <div key={course.id} className="bct-course-inner">
              <img src={course.image} alt="" loading="lazy" />
              <div className="bct-course-copy">
                <h3>{course.title}</h3>
                <p>{course.topics}</p>
                <EnquiryLink course={course.title}>Enquire about this training</EnquiryLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StudentMarquee photos={photos} />

      <section className="bct-section bct-dark" aria-labelledby="bct-videos">
        <div className="bct-wrap">
          <h2 id="bct-videos" data-reveal>Inside the training studio</h2>
          <div className="bct-video-grid">
            {videos.map((video, index) => <VideoCard key={video.file} video={video} index={index} />)}
          </div>
        </div>
      </section>

      <section className="bct-section">
        <div className="bct-wrap bct-founder">
          <div className="bct-founder-photo" data-reveal style={{ '--enter-x': '-35px' }}>
            <img src="/about_page/pravallika.png" alt="Pravallika Dudhi" loading="lazy" />
          </div>
          <div data-reveal style={{ '--enter-x': '35px', '--delay': '100ms' }}>
            <p className="bct-label">Meet the founder</p>
            <h2>Pravallika Dudhi</h2>
            <p>Founder of Brow Crush and an internationally certified permanent makeup artist.</p>
          </div>
        </div>
      </section>

      <section className="bct-section bct-wash">
        <div className="bct-wrap bct-faq">
          <h2 data-reveal>Before you enrol</h2>
          <div data-reveal>
            {questions.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bct-section bct-dark">
        <div className="bct-wrap bct-row" data-reveal>
          <h2>Find your next class.</h2>
          <EnquiryLink>Enquire on WhatsApp</EnquiryLink>
        </div>
      </section>
    </main>
  );
}

const styles = `
  .bct-page {
    --gold: #E9B33A;
    --black: #141414;
    --gold-text: #74591D;
    --line: #ecdfbf;
    background: white;
    color: var(--black);
    overflow: clip;
  }

  .bct-page *, .bct-page *::before, .bct-page *::after { box-sizing: border-box; }
  .bct-page :is(h1, h2, h3, p, figure, ul) { margin: 0; }
  .bct-page img { display: block; width: 100%; }
  .bct-page a { text-decoration: none; }
  .bct-page button { cursor: pointer; font: inherit; }
  .bct-page :is(a, button, summary, [tabindex]):focus-visible {
    outline: 2px solid var(--gold-text);
    outline-offset: 4px;
  }

  .bct-wrap { width: min(calc(100% - 2rem), 76rem); margin-inline: auto; }
  .bct-section { padding-block: clamp(3rem, 7vw, 6rem); }
  .bct-page h2 { font-size: clamp(2rem, 4.5vw, 4rem); line-height: 1.05; letter-spacing: -.045em; font-weight: 700; }
  .bct-page h3 { font-size: clamp(1.6rem, 3vw, 2.6rem); line-height: 1.1; font-weight: 700; }
  .bct-page p { line-height: 1.65; }
  .bct-page .bct-label { color: var(--gold-text); font-size: .75rem; letter-spacing: .18em; font-weight: 800; text-transform: uppercase; margin-bottom: 1rem; }
  .bct-wash { background: #fdf9ef; }
  .bct-dark { background: var(--black); color: white; }
  .bct-page .bct-muted { color: #555; margin-top: 1rem; }
  .bct-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; }

  .bct-intro { max-width: 52rem; margin-inline: auto; text-align: center; }
  .bct-page h1 { font-size: clamp(3rem, 8vw, 7rem); line-height: .98; letter-spacing: -.065em; font-weight: 750; }
  .bct-page h1 em { color: var(--gold-text); font-family: Georgia, serif; font-weight: 400; }
  .bct-page .bct-intro > p:not(.bct-label) { max-width: 38rem; margin: 1.3rem auto 0; }
  .bct-actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 1rem; margin-top: 1.5rem; }

  .bct-button, .bct-toggle, .bct-tabs button {
    min-height: 44px;
    padding: .7rem 1rem;
    border-radius: 999px;
    font-size: .9rem;
    font-weight: 700;
    transition: background .25s, color .25s, transform .25s, border-color .25s;
  }

  .bct-button { display: inline-flex; align-items: center; gap: .6rem; background: var(--gold); color: var(--black); }
  .bct-button:is(:hover, :focus-visible) { background: #f1ce7f; transform: translateY(-3px); }
  .bct-button span, .bct-service-card b { transition: transform .25s ease; }
  .bct-button:hover span, .bct-service-card:hover b { transform: translate(3px, -3px); }
  .bct-text-link { color: var(--black); font-weight: 700; }
  .bct-text-link:hover { text-decoration: underline; }

  .bct-hero-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 1rem; align-items: start; margin-top: 2.75rem; }
  .bct-service-card { position: relative; isolation: isolate; display: flex; align-items: end; aspect-ratio: 3 / 4; padding: 1rem; overflow: hidden; border-radius: 1.15rem; background: var(--black); color: white; }
  .bct-service-card:nth-child(even) { margin-top: 1.25rem; }
  .bct-service-card img, .bct-service-card::after { position: absolute; inset: 0; z-index: -1; }
  .bct-service-card img { height: 100%; object-fit: cover; transition: transform .45s ease; }
  .bct-service-card::after { content: ''; background: linear-gradient(transparent 30%, #111 100%); }
  .bct-service-card span { display: flex; justify-content: space-between; align-items: end; gap: .4rem; width: 100%; font-weight: 750; line-height: 1.2; }
  .bct-service-card:is(:hover, :focus-visible) { transform: translateY(-7px); box-shadow: 0 0 0 2px var(--gold), 0 12px 24px #0003; }
  .bct-service-card:is(:hover, :focus-visible) img { transform: scale(1.1); }

  .bct-page section[id] { scroll-margin-top: 6rem; }
  .bct-tabs { display: flex; flex-wrap: wrap; gap: .55rem; margin-block: 1.45rem; }
  .bct-tabs button, .bct-toggle { background: white; color: var(--black); border: 1px solid var(--line); }
  .bct-tabs button:hover, .bct-toggle:hover { background: #f5e8bf; border-color: var(--gold); }
  .bct-tabs button[aria-pressed="true"] { background: var(--black); color: white; border-color: var(--black); }
  .bct-course { overflow: hidden; border: 1px solid var(--line); border-radius: 1.35rem; background: white; }
  .bct-course-inner, .bct-founder, .bct-faq { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: center; }
  .bct-course-inner > img { aspect-ratio: 4 / 3; height: 100%; object-fit: cover; }
  .bct-course-copy { padding: clamp(1.2rem, 4vw, 3rem); }
  .bct-page .bct-course-copy p { margin-block: 1rem 1.25rem; }
  .bct-founder, .bct-faq { gap: clamp(1.5rem, 5vw, 4rem); }
  .bct-founder-photo { aspect-ratio: 4 / 3; overflow: hidden; border-radius: 1.35rem; }
  .bct-founder-photo img { height: 100%; object-fit: cover; object-position: center 22%; transition: transform .45s ease; }
  .bct-founder-photo:hover img { transform: scale(1.06); }
  .bct-page .bct-founder h2 + p { margin-top: .9rem; }
  .bct-faq details { padding-block: 1rem; border-bottom: 1px solid var(--line); }
  .bct-faq summary { cursor: pointer; font-weight: 700; }
  .bct-page .bct-faq details p { margin-top: .65rem; }

  .bct-marquee { margin-top: 1.5rem; overflow: hidden; }
  .bct-track { display: flex; width: max-content; animation: bct-marquee var(--duration) linear infinite; }
  .bct-page .bct-strip { display: flex; flex: none; gap: .85rem; padding: 0 .85rem 0 0; list-style: none; }
  .bct-strip li { width: clamp(10rem, 22vw, 20rem); aspect-ratio: 4 / 5; overflow: hidden; background: #f6f3eb; border-radius: 1rem; }
  .bct-strip img { height: 100%; object-fit: contain; }
  .bct-marquee[data-still="true"] { overflow-x: auto; }
  .bct-marquee[data-still="true"] .bct-track { animation: none; }
  .bct-marquee[data-still="true"] [data-repeat="true"] { display: none; }
  @keyframes bct-marquee { to { transform: translateX(-50%); } }

  .bct-video-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; margin-top: 1.5rem; }
  .bct-video-card { min-width: 0; border: 1px solid #fff3; border-radius: 1rem; background: #222; overflow: hidden; }
  .bct-video-card:is(:hover, :focus-within) { transform: translateY(-5px); border-color: var(--gold); }
  .bct-video-card video, .bct-video-fallback { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: contain; background: #090909; }
  .bct-video-fallback { display: grid; place-items: center; text-align: center; padding: 1rem; }
  .bct-video-card figcaption { color: white; font-size: .9rem; font-weight: 650; padding: .9rem; }

  @media (hover: hover) {
    .bct-marquee:hover .bct-track { animation-play-state: paused; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .bct-scroll-ready [data-reveal] {
      opacity: 0;
      translate: var(--enter-x, 0px) 38px;
      transition: opacity .65s ease var(--delay, 0ms), translate .75s ease var(--delay, 0ms),
        transform .3s ease, box-shadow .3s ease, border-color .3s ease;
    }

    .bct-scroll-ready [data-visible], .bct-scroll-ready [data-reveal]:focus-within {
      opacity: 1;
      translate: 0 0;
    }
  }

  @media (max-width: 850px) {
    .bct-hero-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: .65rem; }
    .bct-service-card { grid-column: span 2; padding: .65rem; font-size: .85rem; }
    .bct-service-card:nth-child(even) { margin-top: 0; }
    .bct-service-card:nth-child(n+4) { grid-column: span 3; aspect-ratio: 4 / 3; }
    .bct-video-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  @media (max-width: 620px) {
    .bct-course-inner, .bct-founder, .bct-faq { grid-template-columns: minmax(0, 1fr); }
    .bct-course-inner > img { aspect-ratio: 16 / 10; }
  }

  @media (max-width: 460px) {
    .bct-video-grid { grid-template-columns: minmax(0, 1fr); }
  }

  @media (prefers-reduced-motion: reduce) {
    .bct-page *, .bct-page *::after { animation: none !important; transition: none !important; }
    .bct-page :is(.bct-service-card, .bct-service-card img, .bct-service-card b,
      .bct-founder-photo img, .bct-video-card, .bct-button, .bct-button span) { transform: none !important; }
    .bct-marquee { overflow-x: auto; }
    .bct-marquee [data-repeat="true"], .bct-toggle { display: none; }
  }
`;