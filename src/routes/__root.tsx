import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { consentDefaults } from "@/lib/consent-defaults";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieConsent } from "@/components/cookie-consent";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Toaster } from "@/components/ui/sonner";

function CookieSettingsLink() {
  return <button type="button" className="mt-6 text-xs text-muted-foreground underline underline-offset-4" onClick={() => window.dispatchEvent(new Event("yuji:cookie-settings"))}>Configurações de cookies</button>;
}

function NotFoundComponent() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4">
      <div className="max-w-xl text-center">
        <p className="eyebrow justify-center">Erro 404</p>
        <h1 className="mt-5 font-display text-7xl">Fora do traço.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">A página que você procura não existe ou mudou de endereço.</p>
        <Link to="/" className="button-primary mt-7">Voltar ao início</Link>
        <br /><CookieSettingsLink />
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-background px-4">
      <div className="max-w-lg text-center">
        <p className="eyebrow justify-center">Algo saiu do traço</p>
        <h1 className="mt-5 font-display text-5xl">Esta página não carregou.</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">Tente novamente ou volte ao início.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="button-primary">Tentar novamente</button>
          <a href="/" className="button-outline">Voltar ao início</a>
        </div>
        <CookieSettingsLink />
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:site_name", content: "Yuji Studio Tattoo" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,ital,wght@6..96,400..700;1,6..96,400..700&family=Caveat:wght@500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
    ],
    scripts: [{ children: consentDefaults, defer: true }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>
        {children}
        <CookieConsent />
        <Toaster />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div data-site-content>
        <SiteHeader />
        <main><Outlet /></main>
        <SiteFooter />
        <WhatsAppFloat />
      </div>
    </QueryClientProvider>
  );
}
