import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';
import PropTypes from 'prop-types';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import testimonialsData from '../data/testimonials.json';
import '../styles/testimonios.css';

const TestimonialVideoCard = memo(function TestimonialVideoCard({
  item,
  index,
  total,
  sectionVisible,
  trackRef,
  isPlaying,
  onPlayRequest,
  onPauseNotice,
  registerVideo,
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // Cargar metadatos (primer frame) solo cuando la sección está cerca Y la tarjeta entra al carrusel
  useEffect(() => {
    if (!sectionVisible || shouldLoad || typeof window === 'undefined') {
      return undefined;
    }

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        root: trackRef.current || null,
        rootMargin: '0px 180px 0px 180px',
        threshold: 0.05,
      }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [sectionVisible, shouldLoad, trackRef]);

  useEffect(() => {
    registerVideo(item.id, videoRef.current);
    return () => registerVideo(item.id, null);
  }, [item.id, registerVideo, shouldLoad]);

  const handlePlayClick = () => {
    if (!shouldLoad) setShouldLoad(true);
    onPlayRequest(item.id);
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.play().catch(() => {});
    }
  };

  const labelNumber = String(index + 1).padStart(2, '0');
  const displayName = item.name?.trim();
  const displayCourse = item.course?.trim();

  return (
    <article
      ref={cardRef}
      className={`tt-card ${isPlaying ? 'is-playing' : ''}`}
      aria-label={displayName ? `Testimonio de ${displayName}` : `Testimonio ${index + 1} de ${total}`}
    >
      <div className="tt-video-frame">
        {!isReady && (
          <div className="tt-skeleton" aria-hidden="true">
            <span className="tt-skeleton-pulse" />
          </div>
        )}

        <video
          ref={videoRef}
          className={`tt-video ${isReady ? 'is-loaded' : ''}`}
          src={shouldLoad ? `${item.video}#t=0.1` : undefined}
          preload="metadata"
          playsInline
          controls={isPlaying}
          controlsList="nodownload"
          onLoadedData={() => setIsReady(true)}
          onPlay={() => onPlayRequest(item.id)}
          onEnded={() => onPauseNotice(item.id)}
        />

        {!isPlaying && (
          <button
            type="button"
            className="tt-play-overlay"
            onClick={handlePlayClick}
            aria-label={
              displayName
                ? `Reproducir testimonio de ${displayName}`
                : `Reproducir testimonio ${index + 1}`
            }
          >
            <span className="tt-play-circle" aria-hidden="true">
              <Play size={28} fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        )}
      </div>

      <div className="tt-card-footer">
        <div className="tt-card-meta">
          <span className="tt-card-index">
            {labelNumber} / {String(total).padStart(2, '0')}
          </span>
          {displayName ? (
            <>
              <h3 className="tt-card-name">{displayName}</h3>
              {displayCourse && <p className="tt-card-course">{displayCourse}</p>}
            </>
          ) : (
            <p className="tt-card-handle">Comunikate Academy</p>
          )}
        </div>
      </div>
    </article>
  );
});

TestimonialVideoCard.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    video: PropTypes.string.isRequired,
    name: PropTypes.string,
    course: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  sectionVisible: PropTypes.bool.isRequired,
  trackRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
  isPlaying: PropTypes.bool.isRequired,
  onPlayRequest: PropTypes.func.isRequired,
  onPauseNotice: PropTypes.func.isRequired,
  registerVideo: PropTypes.func.isRequired,
};

export function TestimonialsSlider() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const videosMapRef = useRef(new Map());
  const rafIdRef = useRef(null);

  const [sectionVisible, setSectionVisible] = useState(false);
  const [playingId, setPlayingId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState('Todos');
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const courses = useMemo(() => {
    const unique = Array.from(
      new Set(testimonialsData.map((t) => t.course?.trim()).filter(Boolean))
    );
    return unique.length > 1 ? ['Todos', ...unique] : [];
  }, []);

  const filteredTestimonials = useMemo(() => {
    if (selectedCourse === 'Todos') return testimonialsData;
    return testimonialsData.filter((t) => t.course?.trim() === selectedCourse);
  }, [selectedCourse]);

  const registerVideo = useCallback((id, node) => {
    if (node) {
      videosMapRef.current.set(id, node);
    } else {
      videosMapRef.current.delete(id);
    }
  }, []);

  const pauseAllExcept = useCallback((exceptId = null) => {
    videosMapRef.current.forEach((videoEl, id) => {
      if (id !== exceptId && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
  }, []);

  const handlePlayRequest = useCallback(
    (id) => {
      pauseAllExcept(id);
      setPlayingId(id);
    },
    [pauseAllExcept]
  );

  const handlePauseNotice = useCallback((id) => {
    setPlayingId((prev) => (prev === id ? null : prev));
  }, []);

  // Activar carga lazy solo al acercarse a la sección y pausar al salir
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setSectionVisible(true);
      return undefined;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSectionVisible(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    const pauseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            pauseAllExcept(null);
            setPlayingId(null);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      loadObserver.observe(sectionRef.current);
      pauseObserver.observe(sectionRef.current);
    }

    return () => {
      loadObserver.disconnect();
      pauseObserver.disconnect();
    };
  }, [pauseAllExcept]);

  const measureScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const nextPrev = scrollLeft > 8;
    const nextNext = scrollLeft + clientWidth < scrollWidth - 8;

    setCanScrollPrev((prev) => (prev === nextPrev ? prev : nextPrev));
    setCanScrollNext((prev) => (prev === nextNext ? prev : nextNext));

    const firstCard = track.querySelector('.tt-card');
    if (firstCard) {
      const step = firstCard.offsetWidth + 20;
      if (step > 0) {
        const idx = Math.max(0, Math.min(Math.round(scrollLeft / step), filteredTestimonials.length - 1));
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      }
    }
  }, [filteredTestimonials.length]);

  const handleTrackScroll = useCallback(() => {
    if (rafIdRef.current !== null || typeof window === 'undefined') return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      measureScrollState();
    });
  }, [measureScrollState]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    measureScrollState();
    window.addEventListener('resize', handleTrackScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', handleTrackScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [measureScrollState, handleTrackScroll]);

  const scrollToCard = useCallback((index) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll('.tt-card');
    const target = cards[index];
    if (target) {
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleStep = useCallback((direction) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector('.tt-card');
    const cardWidth = firstCard ? firstCard.offsetWidth + 20 : 312;
    const visibleCount = Math.max(1, Math.floor(track.clientWidth / cardWidth));
    const delta = direction === 'next' ? visibleCount * cardWidth : -visibleCount * cardWidth;

    track.scrollBy({ left: delta, behavior: 'smooth' });
  }, []);

  const handleFilterChange = useCallback(
    (course) => {
      pauseAllExcept(null);
      setPlayingId(null);
      setSelectedCourse(course);
      setActiveIndex(0);
      if (trackRef.current) {
        trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    },
    [pauseAllExcept]
  );

  return (
    <section className="tt-section" ref={sectionRef} aria-label="Testimonios de estudiantes">
      <div className="tt-header">
        <h2 className="tt-title">TESTIMONIOS</h2>
      </div>

      {courses.length > 0 && (
        <div className="tt-filters" role="tablist" aria-label="Filtrar testimonios por curso">
          {courses.map((course) => (
            <button
              key={course}
              type="button"
              role="tab"
              aria-selected={selectedCourse === course}
              className={`tt-filter-btn ${selectedCourse === course ? 'is-active' : ''}`}
              onClick={() => handleFilterChange(course)}
            >
              {course}
            </button>
          ))}
        </div>
      )}

      <div className="tt-carousel-shell">
        <button
          type="button"
          className="tt-nav-btn tt-nav-prev"
          onClick={() => handleStep('prev')}
          disabled={!canScrollPrev}
          aria-label="Testimonios anteriores"
        >
          <ChevronLeft size={26} strokeWidth={2.5} aria-hidden="true" />
        </button>

        <div
          className="tt-track"
          ref={trackRef}
          onScroll={handleTrackScroll}
          tabIndex={0}
          aria-label="Carrusel de testimonios en video"
        >
          {filteredTestimonials.map((item, idx) => (
            <TestimonialVideoCard
              key={item.id}
              item={item}
              index={idx}
              total={filteredTestimonials.length}
              sectionVisible={sectionVisible}
              trackRef={trackRef}
              isPlaying={playingId === item.id}
              onPlayRequest={handlePlayRequest}
              onPauseNotice={handlePauseNotice}
              registerVideo={registerVideo}
            />
          ))}
        </div>

        <button
          type="button"
          className="tt-nav-btn tt-nav-next"
          onClick={() => handleStep('next')}
          disabled={!canScrollNext}
          aria-label="Siguientes testimonios"
        >
          <ChevronRight size={26} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      <div className="tt-controls-bottom">
        <div className="tt-dots" role="tablist" aria-label="Indicadores de testimonio">
          {filteredTestimonials.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`tt-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={() => scrollToCard(idx)}
              aria-label={`Ir al testimonio ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSlider;
