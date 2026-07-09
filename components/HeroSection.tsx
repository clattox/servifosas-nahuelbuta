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

      {/* Contenido principal centrado */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 sm:px-8">
        <div className="mx-auto max-w-4xl w-full flex flex-col items-center text-center">
          {/* Logo */}
          <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
            <img
              src="/images/logo-servifosas.png"
              alt="Servifosas Nahuelbuta"
              width={320}
              height={128}
              loading="eager"
              className="h-28 sm:h-32 w-auto brightness-0 invert"
            />
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-paper animate-fade-up text-balance mt-8" style={{ animationDelay: '150ms' }}>
            Limpieza de fosas y soluciones sanitarias,{" "}
            <span className="text-amber relative inline-block">
              hechas para durar.
              <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-amber/60 rounded-full" />
            </span>
          </h1>

          <p className="font-body text-lg sm:text-xl text-paper/80 max-w-xl animate-fade-up mt-6" style={{ animationDelay: '300ms' }}>
            Soluciones sanitarias eficientes y responsables en la Provincia de Arauco.
          </p>

          {/* Botones CTA */}
          <div className="flex flex-wrap gap-4 pt-8 animate-fade-up" style={{ animationDelay: '450ms' }}>
            <a
              href="https://wa.me/56993099113?text=Hola,%20quiero%20cotizar%20un%20servicio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm bg-[#25D366] text-white font-medium px-8 py-4 hover:bg-[#25D366]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 active:scale-[0.97] text-base"
            >
              Solicitar por WhatsApp
            </a>
            <a
              href="tel:+56993099113"
              className="inline-flex items-center rounded-sm border-2 border-paper/60 text-paper font-medium px-8 py-4 hover:bg-paper/10 transition-all duration-300 active:scale-[0.97] text-base"
            >
              Llamar ahora
            </a>
          </div>
        </div>
      </div>

      {/* Franja inferior con beneficios */}
      <div className="relative z-10 pb-8 sm:pb-10 px-5 sm:px-8">
        <div className="mx-auto max-w-5xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: "✓", text: "Más de 10 años de experiencia" },
            { icon: "✓", text: "Resolución Sanitaria vigente" },
            { icon: "✓", text: "Contrato con ESSBIO" },
            { icon: "✓", text: "Cobertura Provincia de Arauco" },
          ].map((item) => (
            <div
              key={item.text}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-4 py-3 text-center"
            >
              <span className="text-amber text-sm font-bold">{item.icon}</span>
              <p className="text-paper/90 text-xs sm:text-sm mt-1 font-body leading-tight">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
