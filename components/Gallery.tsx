"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PHOTOS = [
  { src: "/images/hero-camion-lago.jpg", alt: "Camión NQR 919 en terreno, Provincia de Arauco" },
  { src: "/images/camion-en-calle.jpg", alt: "Servicio de limpieza de fosas en calle" },
  { src: "/images/flota-patio.jpg", alt: "Flota completa Servifosas Nahuelbuta" },
  { src: "/images/estanque-detalle.jpg", alt: "Estanque de extracción de aguas servidas" },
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

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox, close]);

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

        {/* 1 columna en mobile, 2 en tablet/desktop */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {PHOTOS.map((photo, i) => (
            <RevealOnScroll key={photo.src}>
              <button
                onClick={() => setLightbox(photo)}
                className="group relative overflow-hidden rounded-sm border border-concrete-light bg-paper-dim w-full text-left cursor-pointer"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-paper text-sm font-body leading-tight">{photo.alt}</p>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 sm:p-8 transition-opacity duration-300"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 flex items-center justify-center text-white/80 hover:text-white transition-colors z-10"
            aria-label="Cerrar"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-screen max-w-screen object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
