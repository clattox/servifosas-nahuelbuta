"use client";

const LOGOS = [
  { src: "/images/clientes/ecopsa.png", alt: "ECOPSA" },
  { src: "/images/clientes/muni-traiguen.png", alt: "Municipalidad de Traiguén" },
  { src: "/images/clientes/pyl.png", alt: "PyL Constructora" },
  { src: "/images/clientes/don-pedro.png", alt: "Constructora Don Pedro" },
  { src: "/images/clientes/minm.png", alt: "MINM Ingeniería" },
  { src: "/images/clientes/soser.jpg", alt: "SOSER" },
  { src: "/images/clientes/enerco.jpg", alt: "Enerco" },
  { src: "/images/clientes/bitumix.png", alt: "Bitumix" },
  { src: "/images/clientes/gevial.png", alt: "Gevial" },
  { src: "/images/clientes/gyo.png", alt: "GyO Empresas" },
  { src: "/images/clientes/propano.png", alt: "Propano" },
  { src: "/images/clientes/muni-canete.png", alt: "Municipalidad de Cañete" },
  { src: "/images/clientes/muni-tirua.png", alt: "Municipalidad de Tirúa" },
];

export default function ClientsCarousel() {
  return (
    <section className="relative py-12 sm:py-16 px-5 sm:px-8 bg-ink overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-paper/60 text-center mb-10">
          EMPRESAS Y MUNICIPIOS QUE CONFÍAN EN NOSOTROS
        </p>

        <div className="relative w-full overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)" }}>
          <div className="flex gap-12 sm:gap-16 items-center carousel-track">
            {/* Dos copias para efecto infinito */}
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="shrink-0 flex items-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-8 sm:h-10 md:h-12 w-auto object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-all duration-300"
                  loading="lazy"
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
