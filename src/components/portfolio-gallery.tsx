import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

import { portfolioItems, type PortfolioItem } from "@/lib/site-data";

const filters = ["Todos", "Lettering", "Floral"] as const;

export function PortfolioGallery({ withFilters = false }: { withFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const visible = filter === "Todos" ? portfolioItems : portfolioItems.filter((item) => item.category === filter);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [selected]);

  return (
    <>
      {withFilters && (
        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filtrar portfólio">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={filter === item ? "button-primary min-h-11 px-4 py-2" : "button-outline min-h-11 px-4 py-2"}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-3">
        {visible.map((item, index) => (
          <article key={item.id} className="portfolio-card group">
            <button type="button" className="block w-full text-left" onClick={() => setSelected(item)} aria-label={`Ampliar ${item.title}`}>
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
                <img src={item.image} alt={item.alt} loading={index === 0 ? "eager" : "lazy"} className="portfolio-image" style={{ objectPosition: item.position }} />
                <span className="absolute top-3 left-3 border border-border bg-background/90 px-2 py-1 text-[0.6rem] tracking-[0.14em] uppercase">{item.category}</span>
                <span className="absolute right-3 bottom-3 grid size-10 place-items-center bg-primary text-primary-foreground transition-transform group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-border py-4">
                <div><h3 className="font-display text-2xl">{item.title}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{item.detail}</p></div>
                <span className="font-display text-lg text-primary">0{portfolioItems.indexOf(item) + 1}</span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-background/95 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
          <button type="button" className="absolute top-5 right-5 grid size-12 place-items-center border border-border bg-card" aria-label="Fechar imagem" onClick={() => setSelected(null)}><X className="size-5" /></button>
          <div className="max-h-[90svh] w-full max-w-4xl overflow-auto" onClick={(event) => event.stopPropagation()}>
            <img src={selected.image} alt={selected.alt} className="mx-auto max-h-[72svh] w-auto max-w-full object-contain" />
            <div className="mt-4 text-center"><p className="eyebrow justify-center">{selected.category}</p><h2 className="mt-2 font-display text-3xl">{selected.title}</h2><p className="mt-2 text-sm text-muted-foreground">{selected.detail}</p></div>
          </div>
        </div>
      )}
    </>
  );
}
