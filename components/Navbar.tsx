"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#banos-quimicos", label: "Baños Químicos" },
  { href: "#flota", label: "Flota" },
  { href: "#confianza", label: "Confianza" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-xl border-b border-concrete-light shadow-[0_1px_0_rgba(0,0,0,0.03)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20 gap-4">
        <a href="#top" className="flex items-center gap-2 group shrink-0">
          {/* Logo imagen en mobile, texto en desktop */}
          <img
            src="/images/logo-servifosas.png"
            alt="Servifosas Nahuelbuta"
            width={160}
            height={48}
            loading="eager"
            className={`h-8 sm:hidden w-auto transition-opacity duration-300 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
          />
          <span className={`hidden sm:flex items-baseline gap-2 group`}>
            <span className={`font-display font-extrabold text-lg sm:text-xl tracking-tight transition-colors duration-300 whitespace-nowrap ${
              scrolled ? "text-petrol group-hover:text-amber" : "text-paper group-hover:text-amber"
            }`}>
              SERVIFOSAS
            </span>
            <span className={`font-mono text-[11px] sm:text-xs tracking-widest transition-colors duration-300 whitespace-nowrap ${
              scrolled ? "text-forest" : "text-white"
            }`}>
              NAHUELBUTA
            </span>
          </span>
        </a>

        <ul className={`hidden md:flex items-center gap-8 font-body text-sm ${
          scrolled ? "text-ink/80" : "text-white font-semibold"
        }`}>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-amber after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? "hover:text-petrol" : "hover:text-white/80"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+56993099113"
            className="inline-flex items-center gap-2 text-concrete hover:text-petrol transition-colors font-mono text-xs"
            aria-label="Llamar al +569 93099113"
          >
            <Phone size={14} strokeWidth={1.5} />
            +569 93099113
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center rounded-sm bg-petrol text-paper text-sm font-medium px-4 py-2.5 hover:bg-petrol-light transition-all duration-300 hover:shadow-lg hover:shadow-petrol/20 active:scale-[0.97]"
          >
            Cotizar servicio
          </a>
        </div>

        {/* Botón hamburguesa: blanco sobre hero, petrol cuando scrolled */}
        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden p-2 -mr-2 transition-colors duration-300 ${
            open || scrolled ? "text-petrol" : "text-paper"
          }`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-paper/95 backdrop-blur-xl border-t border-concrete-light px-5 pb-6 pt-2 animate-fade-in">
          <ul className="flex flex-col gap-4 font-body text-base">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-ink hover:text-petrol transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-concrete-light">
              <a
                href="tel:+56993099113"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 text-concrete font-mono text-sm"
              >
                <Phone size={14} strokeWidth={1.5} />
                +569 93099113
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full justify-center rounded-sm bg-petrol text-paper text-sm font-medium px-4 py-3 hover:bg-petrol-light transition-colors"
              >
                Cotizar servicio
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
