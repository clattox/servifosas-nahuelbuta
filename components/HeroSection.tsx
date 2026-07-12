"use client";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col"
    >
      {/* Foto de fondo a pantalla completa */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-camion-lago.jpg"
          alt="Camión NQR 919 de Servifosas Nahuelbuta frente al lago, Provincia de Arauco"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Overlay oscuro */}
        <div className="absolute inset-0 bg-ink/70" />
      </div>

      {/* Logo protagonista — dentro del flujo del Hero, debajo del Navbar fijo */}
      <div className="relative z-10 pt-24 sm:pt-28 flex justify-center px-5 sm:px-8">
        <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
          <img
            src="/images/logo-servifosas.png"
            alt="Servifosas Nahuelbuta"
            width={320}
            height={128}
            loading="eager"
            className="h-16 sm:h-28 lg:h-32 w-auto brightness-0 invert"
          />
        </div>
      </div>

      {/* Contenido principal centrado */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-8">
        <div className="mx-auto max-w-4xl w-full flex flex-col items-center text-center">
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-6xl tracking-tight text-paper animate-fade-up text-balance mt-6 sm:mt-8" style={{ animationDelay: '150ms' }}>
            Limpieza de fosas, arriendo de baños químicos y soluciones sanitarias,{" "}
            <span className="text-amber relative inline-block">
              hechas para durar.
              <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-amber/60 rounded-full" />
            </span>
          </h1>

          <p className="font-body text-base sm:text-lg lg:text-xl text-paper/80 max-w-xl animate-fade-up mt-4 sm:mt-6" style={{ animationDelay: '300ms' }}>
            Soluciones sanitarias eficientes y responsables en la Provincia de Arauco.
          </p>

          {/* Botones CTA: apilados en mobile, fila en desktop */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 sm:pt-8 w-full sm:w-auto animate-fade-up" style={{ animationDelay: '450ms' }}>
            <a
              href="https://wa.me/56993099113?text=Hola,%20quiero%20cotizar%20un%20servicio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-[#25D366] text-white font-medium px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-[#25D366]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 active:scale-[0.97] text-sm sm:text-base"
            >
              Solicitar por WhatsApp
            </a>
            <a
              href="tel:+56993099113"
              className="inline-flex items-center justify-center rounded-sm border-2 border-paper/60 text-paper font-medium px-6 sm:px-8 py-3.5 sm:py-4 hover:bg-paper/10 transition-all duration-300 active:scale-[0.97] text-sm sm:text-base"
            >
              Llamar ahora
            </a>
          </div>
        </div>
      </div>

      {/* Franja inferior con beneficios: 1 col en mobile, 2x2 en tablet, 4 en desktop */}
      <div className="relative z-10 pb-6 sm:pb-8 lg:pb-10 px-5 sm:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
          {[
            { icon: "✓", text: "Más de 10 años de experiencia" },
            { icon: "✓", text: "Resolución Sanitaria vigente" },
            { icon: "✓", text: "Contrato con ESSBIO" },
            { icon: "✓", text: "Cobertura Provincia de Arauco" },
          ].map((item) => (
            <div
              key={item.text}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-3 sm:px-4 py-2.5 sm:py-3 text-center"
            >
              <span className="text-amber text-xs sm:text-sm font-bold">{item.icon}</span>
              <p className="text-paper/90 text-xs sm:text-sm mt-0.5 sm:mt-1 font-body leading-tight">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
