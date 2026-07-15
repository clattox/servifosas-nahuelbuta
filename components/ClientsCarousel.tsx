"use client";

import Image from "next/image";

const LOGOS = [
  { src: "/images/clientes/ecopsa.png", alt: "ECOPSA", w: 218, h: 44 },
  { src: "/images/clientes/muni-traiguen.png", alt: "Municipalidad de Traiguén", w: 1024, h: 993 },
  { src: "/images/clientes/pyl.png", alt: "PyL Constructora", w: 1400, h: 500 },
  { src: "/images/clientes/don-pedro.png", alt: "Constructora Don Pedro", w: 1920, h: 1080 },
  { src: "/images/clientes/minm.png", alt: "MINM Ingeniería", w: 966, h: 415 },
  { src: "/images/clientes/soser.jpg", alt: "SOSER", w: 726, h: 321 },
  { src: "/images/clientes/enerco.jpg", alt: "Enerco", w: 274, h: 274 },
  { src: "/images/clientes/bitumix.png", alt: "Bitumix", w: 290, h: 174 },
  { src: "/images/clientes/gevial.png", alt: "Gevial", w: 270, h: 80 },
  { src: "/images/clientes/gyo.png", alt: "GyO Empresas", w: 1250, h: 415 },
  { src: "/images/clientes/propano.png", alt: "Propano", w: 1586, h: 502 },
  { src: "/images/clientes/muni-canete.png", alt: "Municipalidad de Cañete", w: 432, h: 462 },
  { src: "/images/clientes/muni-tirua.png", alt: "Municipalidad de Tirúa", w: 606, h: 506 },
];

export default function ClientsCarousel() {
  return (
    <section className="relative py-12 sm:py-16 px-5 sm:px-8 bg-ink overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-paper/60 text-center mb-10">
          EMPRESAS Y MUNICIPIOS QUE CONFÍAN EN NOSOTROS
        </p>

        <div className="relative w-full overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)" }}>
          <div className="flex gap-14 sm:gap-20 items-center carousel-track">
            {/* Dos copias para efecto infinito */}
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="shrink-0 flex items-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.w}
                  height={logo.h}
                  className="h-12 sm:h-14 md:h-16 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300"
                  style={{ width: "auto", height: "3rem" }}
                  sizes="(max-width: 640px) 80px, 120px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .carousel-track {
          animation: carousel-scroll 30s linear infinite;
          width: fit-content;
        }

        @media (prefers-reduced-motion: reduce) {
          .carousel-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
