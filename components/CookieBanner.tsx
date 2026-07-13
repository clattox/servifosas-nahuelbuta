"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

type Consent = "accepted" | "rejected" | "custom" | null;

export default function CookieBanner() {
  const [consent, setConsent] = useState<Consent>(null);
  const [analytics, setAnalytics] = useState(true);
  const [showConfig, setShowConfig] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("cookie-consent") as Consent | null;
    if (!stored) {
      // Pequeño retardo para que aparezca con transición
      requestAnimationFrame(() => setVisible(true));
    } else {
      setConsent(stored);
      if (stored === "accepted") {
        setAnalytics(true);
      } else if (stored === "rejected") {
        setAnalytics(false);
      } else {
        // custom
        setAnalytics(localStorage.getItem("cookie-analytics") === "true");
      }
    }
  }, []);

  const save = (c: Consent, a: boolean) => {
    localStorage.setItem("cookie-consent", c ?? "custom");
    localStorage.setItem("cookie-analytics", String(a));
    setConsent(c);
    setAnalytics(a);
    setShowConfig(false);
    setVisible(false);
  };

  const acceptAll = () => save("accepted", true);
  const rejectAll = () => save("rejected", false);
  const saveConfig = () => save("custom", analytics);

  if (consent !== null || !visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 transition-all duration-500 ease-in-out"
      style={{
        transform: visible ? "translateY(0)" : "translateY(100%)",
        opacity: visible ? 1 : 0,
      }}
    >
      <div className="bg-ink text-paper shadow-lg border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 sm:py-5">
          {!showConfig ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <p className="font-body text-sm text-paper/80 leading-relaxed flex-1">
                Este sitio utiliza cookies para mejorar tu experiencia. Puedes aceptar, rechazar o configurar tus preferencias.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full sm:w-auto">
                <button
                  onClick={acceptAll}
                  className="rounded-sm bg-amber text-white font-medium text-sm px-5 py-2.5 hover:bg-amber-light transition-colors"
                >
                  Aceptar
                </button>
                <button
                  onClick={rejectAll}
                  className="rounded-sm border border-paper/40 text-paper font-medium text-sm px-5 py-2.5 hover:bg-white/10 transition-colors"
                >
                  Rechazar
                </button>
                <button
                  onClick={() => setShowConfig(true)}
                  className="font-mono text-xs text-paper/50 hover:text-paper transition-colors text-center sm:text-left"
                >
                  Configurar cookies
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base">Configurar cookies</h3>
                <button
                  onClick={() => setShowConfig(false)}
                  className="text-paper/50 hover:text-paper transition-colors"
                  aria-label="Cerrar configuración"
                >
                  <X size={18} strokeWidth={1.6} />
                </button>
              </div>

              <div className="space-y-3">
                {/* Necesarias */}
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <div>
                    <p className="font-body text-sm font-medium text-paper">Cookies necesarias</p>
                    <p className="font-body text-xs text-paper/50 mt-0.5">Funcionamiento básico del sitio</p>
                  </div>
                  <span className="text-xs font-mono text-paper/40 bg-white/10 px-2 py-1 rounded-sm">
                    Siempre activas
                  </span>
                </div>

                {/* Análisis */}
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-body text-sm font-medium text-paper">Cookies de análisis</p>
                    <p className="font-body text-xs text-paper/50 mt-0.5">Google Fonts, métricas de uso</p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={analytics}
                    onClick={() => setAnalytics((v) => !v)}
                    className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                      analytics ? "bg-amber" : "bg-white/20"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                        analytics ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={saveConfig}
                  className="rounded-sm bg-amber text-white font-medium text-sm px-5 py-2.5 hover:bg-amber-light transition-colors"
                >
                  Guardar preferencias
                </button>
                <button
                  onClick={() => setShowConfig(false)}
                  className="font-mono text-xs text-paper/50 hover:text-paper transition-colors"
                >
                  Volver
                </button>
              </div>
            </div>
          )}

          <div className="mt-3 text-center sm:text-left">
            <a
              href="/privacidad"
              className="font-mono text-[11px] text-paper/40 hover:text-paper transition-colors underline underline-offset-2"
            >
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
