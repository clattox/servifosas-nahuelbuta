import RouteDiagram from "./RouteDiagram";

export default function HeroSection() {
  return (
    <section id="top" className="paper-texture pt-32 pb-20 sm:pt-40 sm:pb-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-start">
          <div className="flex flex-col items-start gap-6">
            <img
              src="/images/logo-servifosas.png"
              alt="Servifosas Nahuelbuta"
              className="h-20 sm:h-24 w-auto"
            />

            <span className="font-mono text-xs tracking-widest text-forest border border-forest/40 rounded-sm px-3 py-1">
              PROVINCIA DE ARAUCO · REGIÓN DEL BIOBÍO
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink">
              Limpieza de fosas y soluciones sanitarias, hechas para durar.
            </h1>

            <p className="font-body text-lg sm:text-xl text-concrete max-w-xl">
              Soluciones sanitarias eficientes y responsables.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center rounded-sm bg-amber text-paper font-medium px-6 py-3.5 hover:bg-amber/90 transition-colors"
              >
                Cotizar servicio
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center rounded-sm border border-petrol text-petrol font-medium px-6 py-3.5 hover:bg-petrol hover:text-paper transition-colors"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Figura tipo ficha técnica: foto real de terreno, con marco y rótulo, 
              en vez del clásico hero-fondo-con-degradado */}
          <figure className="border border-concrete-light bg-white/40 p-2.5">
            <div className="relative overflow-hidden">
              <img
                src="/images/hero-bg.jpg"
                alt="Camión limpia-fosas de Servifosas Nahuelbuta en terreno, realizando extracción"
                className="w-full h-64 sm:h-72 lg:h-80 object-cover"
              />
              <span className="absolute top-0 left-0 bg-petrol text-paper font-mono text-[10px] tracking-widest px-2.5 py-1">
                REGISTRO EN TERRENO
              </span>
            </div>
            <figcaption className="font-mono text-[11px] tracking-widest text-concrete px-1 pt-2.5">
              CAÑETE — PROVINCIA DE ARAUCO
            </figcaption>
          </figure>
        </div>

        {/* Elemento firma: la ruta del servicio, de la fosa a la planta de tratamiento */}
        <div className="mt-16 sm:mt-20 rounded-sm border border-concrete-light bg-paper/60 py-6 sm:py-8 overflow-x-auto">
          <RouteDiagram className="w-full min-w-[560px] h-auto px-4" />
        </div>
      </div>
    </section>
  );
}
