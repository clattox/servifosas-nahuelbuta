"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const NAV_LINKS = [
  { href: "#nosotros", label: "Nosotros" },
  {
    label: "Servicios",
    dropdown: [
      { href: "#servicios", label: "Limpieza de fosas" },
      { href: "#banos-quimicos", label: "Baños Químicos" },
      { href: "#flota", label: "Flota" },
    ],
  },
  { href: "#confianza", label: "Confianza" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dropdownOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-concrete-light/50"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between h-18 sm:h-22 gap-4">
        {/* Logo + menú agrupados */}
        <div className="flex items-center gap-8 sm:gap-12">
          {/* Logo */}
          <a href="#top" className="shrink-0">
            <Image
              src="/images/logo-servifosas.png"
              alt="Servifosas Nahuelbuta"
              width={400}
              height={235}
              className={`h-10 sm:h-14 w-auto transition-[filter] duration-300 ${
                scrolled
                  ? ""
                  : "drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
              }`}
              priority
            />
          </a>

          {/* Enlaces desktop */}
          <ul
            className={`hidden md:flex items-center gap-8 sm:gap-10 font-body text-sm ${
              scrolled ? "text-ink/80" : "text-white/90"
            }`}
          >
          {NAV_LINKS.map((link) =>
            link.dropdown ? (
              <li
                key={link.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`flex items-center gap-1 py-1 transition-colors ${
                    scrolled ? "hover:text-petrol" : "hover:text-white"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    strokeWidth={1.6}
                    className={`transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-sm shadow-lg border border-concrete-light py-2 animate-fade-in">
                    {link.dropdown.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-ink/80 hover:text-petrol hover:bg-paper-dim/50 transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-amber after:transition-all after:duration-300 hover:after:w-full ${
                    scrolled ? "hover:text-petrol" : "hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          )}
          </ul>
        </div>

        {/* Teléfono + Cotizar desktop */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:+56993099113"
            className={`inline-flex items-center gap-2 transition-colors font-mono text-sm ${
              scrolled
                ? "text-concrete hover:text-petrol"
                : "text-white/80 hover:text-white"
            }`}
            aria-label="Llamar al +569 93099113"
          >
            <Phone size={14} strokeWidth={1.6} />
            +569 93099113
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center rounded-sm bg-amber text-white text-sm font-medium px-5 py-2.5 hover:bg-amber-light transition-all duration-300 hover:shadow-lg hover:shadow-amber/25 active:scale-[0.97]"
          >
            Cotizar
          </a>
        </div>

        {/* Botón hamburguesa */}
        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden p-2 -mr-2 transition-colors duration-300 ${
            open || scrolled ? "text-ink" : "text-white"
          }`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Menú mobile */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-concrete-light px-5 pb-6 pt-2 animate-fade-in shadow-lg">
          <ul className="flex flex-col gap-3 font-body text-base">
            {NAV_LINKS.map((link) =>
              link.dropdown ? (
                <li key={link.label}>
                  <span className="block py-1 text-concrete font-mono text-xs tracking-widest uppercase">
                    {link.label}
                  </span>
                  <div className="ml-4 mt-1 flex flex-col gap-2">
                    {link.dropdown.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block py-1 text-ink hover:text-petrol transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-1 text-ink hover:text-petrol transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              )
            )}
            <li className="pt-3 border-t border-concrete-light">
              <a
                href="tel:+56993099113"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 text-concrete font-mono text-sm"
              >
                <Phone size={14} strokeWidth={1.6} />
                +569 93099113
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-full justify-center rounded-sm bg-amber text-white text-sm font-medium px-4 py-3 hover:bg-amber-light transition-colors"
              >
                Cotizar
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
