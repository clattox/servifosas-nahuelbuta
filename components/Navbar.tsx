"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#flota", label: "Flota" },
  { href: "#confianza", label: "Confianza" },
  { href: "#experiencia", label: "Experiencia" },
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
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper/95 backdrop-blur border-b border-concrete-light" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-16 sm:h-20">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-petrol">
            SERVIFOSAS
          </span>
          <span className="font-mono text-[11px] sm:text-xs tracking-widest text-forest">
            NAHUELBUTA
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-body text-sm text-ink/80">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-petrol transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contacto"
          className="hidden md:inline-flex items-center rounded-sm bg-petrol text-paper text-sm font-medium px-4 py-2.5 hover:bg-petrol-light transition-colors"
        >
          Cotizar servicio
        </a>

        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-petrol"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-paper border-t border-concrete-light px-5 pb-6 pt-2">
          <ul className="flex flex-col gap-4 font-body text-base">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-1 text-ink">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full justify-center rounded-sm bg-petrol text-paper text-sm font-medium px-4 py-3"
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
