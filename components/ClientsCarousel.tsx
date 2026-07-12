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
    <section className="relative py-16 sm:py-20 px-5 sm:px-8 bg-paper border-y border-concrete-light overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-forest text-center mb-10">
          EMPRESAS Y MUNICIPIOS QUE CONFÍAN EN NOSOTROS
        </p>

        <div className="relative w-full overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)" }}>
          <div className="flex gap-8 sm:gap-12 items-center carousel-track">
            {/* Dos copias para efecto infinito */}
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="shrink-0"
              >
                <div className="bg-white rounded-sm px-4 py-2 shadow-sm flex items-center justify-center h-14 sm:h-16">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-10 sm:h-12 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .carousel-track {
          animation: scroll 30s linear infinite;
          width: fit-content;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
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
