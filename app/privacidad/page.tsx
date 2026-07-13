import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function PrivacidadPage() {
  return (
    <main>
      <Navbar />
      <section className="relative px-5 sm:px-8 py-24 sm:py-28 bg-paper">
        <div className="mx-auto max-w-3xl">
          <span className="font-mono text-xs tracking-widest text-forest">LEY 21.719</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink leading-tight text-balance">
            Política de Privacidad
          </h1>
          <p className="font-body text-concrete mt-2 text-sm">
            Última actualización: julio 2026
          </p>

          <div className="mt-12 space-y-10 font-body text-base text-ink/80 leading-relaxed">
            {/* 1 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">1. Responsable del tratamiento</h2>
              <p>Servifosas Nahuelbuta</p>
              <p>Cañete, Provincia de Arauco, Región del Biobío, Chile</p>
              <p>
                Correo:{" "}
                <a href="mailto:servifosas.nahuelbuta@gmail.com" className="text-petrol hover:text-amber transition-colors underline underline-offset-2">
                  servifosas.nahuelbuta@gmail.com
                </a>
              </p>
              <p>
                Teléfono:{" "}
                <a href="tel:+56993099113" className="text-petrol hover:text-amber transition-colors underline underline-offset-2">
                  +569 93099113
                </a>
              </p>
            </section>

            {/* 2 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">2. Datos que recopilamos</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Datos de contacto proporcionados voluntariamente a través de WhatsApp o llamadas telefónicas (nombre, teléfono, dirección del servicio)</li>
                <li>Datos de navegación: dirección IP, tipo de navegador, páginas visitadas (mediante cookies técnicas y de análisis)</li>
              </ul>
            </section>

            {/* 3 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">3. Finalidad del tratamiento</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Responder solicitudes de cotización y coordinar servicios</li>
                <li>Mejorar la experiencia de navegación en el sitio web</li>
                <li>Análisis estadístico del uso del sitio</li>
              </ul>
            </section>

            {/* 4 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">4. Base legal</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Consentimiento del titular (Art. 12, Ley 21.719)</li>
                <li>Ejecución de un contrato o medidas precontractuales</li>
              </ul>
            </section>

            {/* 5 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">5. Cookies</h2>
              <p>Este sitio utiliza:</p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li><strong>Cookies necesarias:</strong> funcionamiento básico del sitio</li>
                <li><strong>Cookies de análisis:</strong> Google Fonts, métricas de uso</li>
              </ul>
              <p className="mt-3">
                Puedes gestionar tus preferencias de cookies en cualquier momento mediante el banner de cookies o contactándonos directamente.
              </p>
            </section>

            {/* 6 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">6. Terceros</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Vercel Inc. (alojamiento web, Estados Unidos)</li>
                <li>Google LLC (fuentes web, Estados Unidos)</li>
              </ul>
            </section>

            {/* 7 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">7. Derechos del titular (ARCOP)</h2>
              <p className="mb-3">
                De acuerdo con la Ley 21.719, usted tiene derecho a:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Acceso:</strong> conocer qué datos personales tratamos</li>
                <li><strong>Rectificación:</strong> corregir datos inexactos</li>
                <li><strong>Cancelación:</strong> solicitar la eliminación de sus datos</li>
                <li><strong>Oposición:</strong> oponerse al tratamiento de sus datos</li>
                <li><strong>Portabilidad:</strong> recibir sus datos en formato estructurado</li>
              </ul>
              <p className="mt-3">
                Para ejercer estos derechos, contactar a:{" "}
                <a href="mailto:servifosas.nahuelbuta@gmail.com" className="text-petrol hover:text-amber transition-colors underline underline-offset-2">
                  servifosas.nahuelbuta@gmail.com
                </a>
              </p>
            </section>

            {/* 8 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">8. Plazo de conservación</h2>
              <p>
                Los datos se conservan mientras sea necesario para la finalidad del tratamiento o mientras exista una relación contractual vigente.
              </p>
            </section>

            {/* 9 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">9. Seguridad</h2>
              <p>
                Aplicamos medidas técnicas y organizativas para proteger los datos personales contra acceso no autorizado, pérdida o destrucción.
              </p>
            </section>

            {/* 10 */}
            <section>
              <h2 className="font-display font-bold text-xl text-ink mb-3">10. Modificaciones</h2>
              <p>
                Nos reservamos el derecho de actualizar esta política. La fecha de última actualización se indica al inicio del documento.
              </p>
            </section>
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
