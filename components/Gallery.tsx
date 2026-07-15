"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const PHOTOS = [
  { src: "/images/hero-camion-lago.jpg", alt: "Camión NQR 919 en terreno, Provincia de Arauco", w: 1920, h: 1212 },
  { src: "/images/camion-perfil-editado.jpg", alt: "Camión limpia-fosas Servifosas Nahuelbuta de perfil", w: 1920, h: 994 },
  { src: "/images/camion-frente-editado.jpg", alt: "Camión limpia-fosas visto desde el frente", w: 1636, h: 1920 },
  { src: "/images/flota-patio.jpg", alt: "Flota completa Servifosas Nahuelbuta", w: 1080, h: 1920 },
  { src: "/images/estanque-detalle.jpg", alt: "Estanque de extracción de aguas servidas", w: 1920, h: 1080 },
  { src: "/images/banos-marca-editado.jpg", alt: "Baños químicos portátiles Servifosas Nahuelbuta con marca", w: 720, h: 538 },
  { src: "/images/banos-vista-general-2-editado.jpg", alt: "Vista general de baños químicos portátiles en terreno", w: 1280, h: 317 },
  { src: "/images/banos-primerplano-1-editado.jpg", alt: "Primer plano de baño químico portátil", w: 720, h: 448 },
  { src: "/images/banos-primerplano-2-editado.jpg", alt: "Detalle de baño químico portátil Servifosas", w: 720, h: 461 },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("animate-fade-up");
            (entry.target as HTMLElement).style.opacity = "1";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealOnScroll({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
}

/** Returns visible slides count for a given viewport width. */
function getVisibleCount(width: number): number {
  if (width < 640) return 1;
  if (width < 1024) return 2;
  return 3;
}

/** Returns the peek fraction (portion of next slide visible) for mobile. */
function getPeekFraction(width: number): number {
  return width < 640 ? 0.07 : 0;
}

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDot, setActiveDot] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [peek, setPeek] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => setLightboxIndex(null), []);

  // Responsive breakpoints
  useEffect(() => {
    const update = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
      setPeek(getPeekFraction(window.innerWidth));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + PHOTOS.length) % PHOTOS.length : null));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % PHOTOS.length : null));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxIndex, close]);

  // Track scroll position to update active dot
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const itemWidth = container.clientWidth / visibleCount;
      const step = itemWidth + 16;
      const idx = Math.round(container.scrollLeft / step);
      setActiveDot(Math.min(idx, PHOTOS.length - 1));
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [visibleCount]);

  // Auto-play: scroll the carousel
  const scrollNext = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const itemWidth = container.clientWidth / visibleCount;
    const step = itemWidth + 16;
    const maxScroll = container.scrollWidth - container.clientWidth;
    const nextScroll = Math.min(container.scrollLeft + step, maxScroll);

    if (nextScroll >= maxScroll) {
      container.scrollTo({ left: maxScroll, behavior: "smooth" });
      setTimeout(() => {
        container.scrollTo({ left: 0, behavior: "instant" });
      }, 600);
    } else {
      container.scrollTo({ left: nextScroll, behavior: "smooth" });
    }
  }, [visibleCount]);

  // Set up auto-play interval
  useEffect(() => {
    if (isPaused) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(scrollNext, 3200);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, scrollNext]);

  // Clean up touch timeout on unmount
  useEffect(() => {
    return () => {
      if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  const handleTouchStart = () => {
    setIsPaused(true);
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
  };

  const handleTouchEnd = () => {
    if (touchTimeoutRef.current) clearTimeout(touchTimeoutRef.current);
    touchTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3000);
  };

  const openLightbox = (index: number) => setLightboxIndex(index);

  const lightboxPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + PHOTOS.length) % PHOTOS.length : null));
  };

  const lightboxNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % PHOTOS.length : null));
  };

  const scrollToDot = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const itemWidth = container.clientWidth / visibleCount;
    const step = itemWidth + 16;
    container.scrollTo({ left: index * step, behavior: "smooth" });
  };

  // Calculate item width: on mobile, show 1 item + small peek of next
  const itemWidthPct = (100 - peek * 100) / visibleCount;
  const gapPx = 16;

  return (
    <section id="galeria" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-paper overflow-hidden">
      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">GALERÍA</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-xl text-ink leading-tight text-balance">
            Nuestro trabajo en imágenes
          </h2>
          <p className="font-body text-concrete mt-5 leading-relaxed max-w-xl">
            Conoce nuestras operaciones y equipos en terreno.
          </p>
        </RevealOnScroll>

        {/* Carrusel */}
        <div
          className="relative mt-12"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Contenedor con scroll-snap */}
          <div
            ref={containerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth
                       [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {PHOTOS.map((photo, i) => (
              <button
                key={photo.src}
                onClick={() => openLightbox(i)}
                className="group relative overflow-hidden rounded-sm border border-concrete-light bg-paper-dim
                           shrink-0 snap-start cursor-pointer text-left
                           focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
                style={{
                  width: `calc(${itemWidthPct}% - ${(gapPx * (visibleCount - 1)) / visibleCount}px)`,
                }}
                aria-label={`Ampliar imagen: ${photo.alt}`}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 93vw, (max-width: 1024px) 46vw, 31vw"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-paper text-sm font-body leading-tight">{photo.alt}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Indicadores de página */}
          <div className="flex justify-center gap-2 mt-6">
            {PHOTOS.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToDot(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === activeDot ? "bg-amber w-4" : "bg-concrete-light hover:bg-concrete"
                }`}
                aria-label={`Ir a imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white transition-colors z-10"
            aria-label="Cerrar"
          >
            <X size={24} strokeWidth={1.6} />
          </button>

          {/* Flecha anterior */}
          <button
            onClick={lightboxPrev}
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10 bg-black/20 hover:bg-black/40 rounded-full"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={28} strokeWidth={1.6} />
          </button>

          {/* Flecha siguiente */}
          <button
            onClick={lightboxNext}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors z-10 bg-black/20 hover:bg-black/40 rounded-full"
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={28} strokeWidth={1.6} />
          </button>

          <Image
            src={PHOTOS[lightboxIndex].src}
            alt={PHOTOS[lightboxIndex].alt}
            width={PHOTOS[lightboxIndex].w}
            height={PHOTOS[lightboxIndex].h}
            className="max-h-screen max-w-screen object-contain rounded-sm shadow-2xl h-auto w-auto"
            onClick={(e) => e.stopPropagation()}
            sizes="100vw"
          />

          {/* Contador */}
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-white/60 bg-black/40 px-3 py-1 rounded-full">
            {lightboxIndex + 1} / {PHOTOS.length}
          </div>
        </div>
      )}
    </section>
  );
}
