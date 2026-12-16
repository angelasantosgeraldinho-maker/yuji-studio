import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Início" },
  { to: "/portfolio", label: "Portfólio" },
  { to: "/camisetas", label: "Camisetas" },
  { to: "/sobre", label: "Sobre" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="section-shell flex h-[4.75rem] items-center justify-between gap-5">
        <Link to="/" className="group flex items-center gap-3" aria-label="Yuji Studio Tattoo — início">
          <span className="grid size-8 place-items-center border border-primary font-display text-xl text-primary transition-transform group-hover:-rotate-6">Y</span>
          <span className="leading-none">
            <strong className="block text-xs font-semibold tracking-[0.19em]">YUJI STUDIO</strong>
            <span className="mt-1 block text-[0.58rem] tracking-[0.35em] text-muted-foreground">TATTOO</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[0.69rem] font-medium tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/orcamento" className="button-primary hidden min-h-10 px-4 py-2 lg:inline-flex">
          Orçamento <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="grid size-11 place-items-center border border-border lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-5 lg:hidden" aria-label="Navegação móvel">
          <div className="mx-auto flex max-w-lg flex-col">
            {links.map((link, index) => (
              <Link key={link.to} to={link.to} className="border-b border-border py-4 font-display text-3xl">
                <span className="mr-4 align-middle font-sans text-[0.6rem] text-primary">0{index + 1}</span>{link.label}
              </Link>
            ))}
            <Link to="/orcamento" className="button-primary mt-5">Pedir orçamento <ArrowUpRight className="size-4" /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
