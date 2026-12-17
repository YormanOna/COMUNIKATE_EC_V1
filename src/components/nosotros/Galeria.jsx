import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import '../../styles/galeria.css';

// Carga automática y ordenada numéricamente de todas las imágenes en src/img/Galeria/
const galleryModules = import.meta.glob('../../img/Galeria/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const INITIAL_VISIBLE = 7;

export function Galeria() {
  const images = useMemo(() => {
    return Object.entries(galleryModules)
      .map(([path, src]) => {
        const filename = path.split('/').pop() || '';
        const num = parseInt(filename, 10);
        return {
          id: filename,
          src,
          order: Number.isNaN(num) ? Number.MAX_SAFE_INTEGER : num,
        };
      })
      .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }, []);

  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const touchStartXRef = useRef(null);
  const thumbsRef = useRef(null);

  const isLightboxOpen = selectedIndex !== null && images.length > 0;
  const displayedImages = showAll ? images : images.slice(0, INITIAL_VISIBLE);

  const openLightbox = useCallback((index) => {
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length));
  }, [images.length]);

  const prevImage = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  // Teclado y bloqueo de scroll del body cuando el Lightbox está abierto
  useEffect(() => {
    if (!isLightboxOpen || typeof window === 'undefined') return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, nextImage, prevImage]);

  // Precargar imagen anterior y siguiente + centrar miniatura activa
  useEffect(() => {
    if (!isLightboxOpen || typeof window === 'undefined') return;

    const nextIdx = (selectedIndex + 1) % images.length;
    const prevIdx = (selectedIndex - 1 + images.length) % images.length;

    [images[nextIdx]?.src, images[prevIdx]?.src].forEach((src) => {
      if (src) {
        const preloadImg = new window.Image();
        preloadImg.src = src;
      }
    });

    const activeThumb = thumbsRef.current?.querySelector('.gl-thumb.is-active');
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [isLightboxOpen, selectedIndex, images]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) nextImage();
      else prevImage();
    }
  };

  if (images.length === 0) return null;

  const currentImage = isLightboxOpen ? images[selectedIndex] : null;
  const remainingCount = Math.max(0, images.length - INITIAL_VISIBLE);

  return (
    <section className="gl-section" id="galeria" aria-label="Galería de fotos de Comunikate Academy">
      <div className="gl-header">
        <h2 className="gl-title">GALERÍA</h2>
      </div>

      <div className="gl-bento-grid">
        {displayedImages.map((image, index) => {
          const isFeatured = index === 0;
          const isWide = index === 7;
          return (
            <button
              key={image.id}
              type="button"
              className={`gl-card ${isFeatured ? 'gl-card--featured' : ''} ${isWide ? 'gl-card--wide' : ''}`}
              onClick={() => openLightbox(index)}
              aria-label={`Ver foto ${index + 1} de ${images.length} en pantalla completa`}
            >
              <img
                src={image.src}
                alt={`Galería Comunikate Academy ${index + 1}`}
                className="gl-card-img"
                loading="lazy"
                decoding="async"
              />
              <span className="gl-card-overlay" aria-hidden="true">
                <span className="gl-card-pill">
                  <ZoomIn size={16} /> Ver foto
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {remainingCount > 0 && (
        <div className="gl-actions">
          <button
            type="button"
            className={showAll ? 'gl-btn gl-btn--secondary' : 'gl-btn gl-btn--primary'}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Ver menos' : `Ver más fotos (+${remainingCount})`}
          </button>
        </div>
      )}

      {isLightboxOpen && currentImage && typeof document !== 'undefined' && createPortal(
        <div
          className="gl-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería, imagen ${selectedIndex + 1} de ${images.length}`}
          onClick={closeLightbox}
        >
          <div className="gl-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
            <span className="gl-lightbox-counter">
              {selectedIndex + 1} / {images.length}
            </span>

            <div className="gl-lightbox-top-actions">
              <button
                type="button"
                className="gl-icon-btn gl-icon-btn--close"
                onClick={closeLightbox}
                aria-label="Cerrar galería"
                title="Cerrar"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          <div
            className="gl-lightbox-stage"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="gl-nav-btn gl-nav-btn--prev"
              onClick={prevImage}
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={32} />
            </button>

            <div className="gl-lightbox-media">
              <img
                src={currentImage.src}
                alt={`Galería Comunikate Academy ${selectedIndex + 1}`}
                className="gl-lightbox-img"
                decoding="async"
              />
            </div>

            <button
              type="button"
              className="gl-nav-btn gl-nav-btn--next"
              onClick={nextImage}
              aria-label="Imagen siguiente"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          <div
            className="gl-thumbs"
            ref={thumbsRef}
            onClick={(e) => e.stopPropagation()}
            aria-label="Miniaturas de la galería"
          >
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                className={`gl-thumb ${idx === selectedIndex ? 'is-active' : ''}`}
                onClick={() => openLightbox(idx)}
                aria-label={`Ir a la imagen ${idx + 1}`}
                aria-current={idx === selectedIndex ? 'true' : undefined}
              >
                <img src={img.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

export default Galeria;
