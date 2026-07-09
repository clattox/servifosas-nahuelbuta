import { Phone, Mail, MapPin } from "lucide-react";

const PHONES = ["+569 93099113", "+569 88965383", "+569 84099275"];
const EMAIL = "servifosas.nahuelbuta@gmail.com";

export default function Footer() {
  return (
    <footer id="contacto" className="px-5 sm:px-8 py-16 sm:py-20 bg-ink text-paper">
      <div className="mx-auto max-w-6xl grid md:grid-cols-[1.1fr_1fr] gap-12">
        <div>
          <span className="font-display font-extrabold text-2xl tracking-tight">
            SERVIFOSAS <span className="text-forest-light">NAHUELBUTA</span>
          </span>
          <p className="font-body text-paper/70 mt-4 max-w-sm leading-relaxed">
            Soluciones sanitarias eficientes y responsables para la Provincia de Arauco.
          </p>
          <p className="font-mono text-xs text-paper/50 mt-8">
            © {new Date().getFullYear()} Servifosas Nahuelbuta. Cañete, Región del Biobío.
          </p>
        </div>

        <div className="font-body">
          <h3 className="font-display font-bold text-lg mb-5">Contacto</h3>

          <div className="flex items-start gap-3 mb-3">
            <MapPin size={18} className="text-amber mt-0.5 shrink-0" />
            <span className="text-paper/80 text-sm">Cañete, Provincia de Arauco, Biobío</span>
          </div>

          <div className="flex items-start gap-3 mb-3">
            <Phone size={18} className="text-amber mt-0.5 shrink-0" />
            <div className="flex flex-col gap-1">
              {PHONES.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="font-mono text-sm text-paper/80 hover:text-amber transition-colors"
                >
                  {p}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail size={18} className="text-amber mt-0.5 shrink-0" />
            <a
              href={`mailto:${EMAIL}`}
              className="font-mono text-sm text-paper/80 hover:text-amber transition-colors break-all"
            >
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
