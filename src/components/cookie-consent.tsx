import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isPolicy = pathname === "/privacidade";

  useEffect(() => {
    const hasGpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    setGpc(hasGpc);
    setAnalytics(readChoice("analytics") === "granted" && !hasGpc);
    void needsAnswer(["analytics"]).then((needed) => setOpen(needed));
    const openSettings = () => {
      setAnalytics(readChoice("analytics") === "granted" && !hasGpc);
      setSettings(true);
      setOpen(true);
    };
    window.addEventListener("yuji:cookie-settings", openSettings);
    const unsubscribe = onConsentChange(() => setOpen(false));
    return () => {
      window.removeEventListener("yuji:cookie-settings", openSettings);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const siteContent = document.querySelector<HTMLElement>("[data-site-content]");
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingBottom;

    if (!isPolicy) {
      if (siteContent) siteContent.inert = true;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus(), 0);
    } else if (panelRef.current) {
      document.body.style.paddingBottom = `${panelRef.current.offsetHeight + 24}px`;
    }

    const trapFocus = (event: KeyboardEvent) => {
      if (isPolicy || event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled)"));
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      if (siteContent) siteContent.inert = false;
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingBottom = previousPadding;
      document.removeEventListener("keydown", trapFocus);
      previousFocus?.focus();
    };
  }, [open, isPolicy, settings]);

  if (!open) return null;

  const answer = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice });
    setOpen(false);
  };

  return (
    <div className={isPolicy ? "cookie-panel-policy" : "cookie-backdrop"}>
      <div
        ref={panelRef}
        className="cookie-card"
        role="dialog"
        aria-modal={isPolicy ? undefined : true}
        aria-labelledby="cookie-title"
      >
        <p className="eyebrow">Sua privacidade</p>
        <h2 id="cookie-title" className="mt-3 font-display text-3xl">{settings ? "Configurações de cookies" : "Você decide o que compartilhar."}</h2>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Contamos visitas sem identificar você. Se aceitar, também medimos cliques e outras ações. Isso nos ajuda a melhorar o site. Consulte a <Link to="/privacidade" className="text-foreground underline underline-offset-4">política de privacidade</Link>.
        </p>

        {settings && (
          <div className="mt-6 border-y border-border">
            <div className="flex items-center justify-between gap-4 border-b border-border py-4">
              <div><p className="text-sm font-medium">Necessários</p><p className="mt-1 text-xs text-muted-foreground">Sempre ativos para o funcionamento do site.</p></div>
              <span className="eyebrow">Ativos</span>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <div><p className="text-sm font-medium">Análise, fornecida pela Lovable</p><p className="mt-1 text-xs text-muted-foreground">Medição de visitas e interações.</p></div>
              <button
                type="button"
                role="switch"
                aria-checked={analytics && !gpc}
                aria-label="Permitir análise"
                disabled={gpc}
                onClick={() => setAnalytics((value) => !value)}
                className="relative h-7 w-12 shrink-0 rounded-full border border-input bg-secondary disabled:opacity-50"
              >
                <span className={`absolute top-1 size-4 rounded-full bg-foreground transition-transform ${analytics && !gpc ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>
          </div>
        )}

        {gpc && <p className="mt-4 text-xs leading-5 text-muted-foreground">O sinal de privacidade do seu navegador está ativo e vale como recusa.</p>}

        {settings ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="button-primary flex-1" onClick={() => answer(analytics && !gpc ? "granted" : "denied")}>Salvar escolha</button>
            <button type="button" className="button-outline flex-1" onClick={() => setSettings(false)}>Voltar</button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button type="button" className="button-primary" onClick={() => answer("denied")}>Recusar tudo</button>
              <button type="button" className="button-primary" onClick={() => answer("granted")}>Aceitar tudo</button>
            </div>
            <button type="button" className="mx-auto mt-4 block text-xs text-muted-foreground underline underline-offset-4" onClick={() => setSettings(true)}>Configurações de cookies</button>
          </>
        )}
      </div>
    </div>
  );
}
