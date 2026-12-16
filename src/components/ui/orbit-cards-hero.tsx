import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { artistImage, portfolioItems } from "@/lib/site-data";

const orbitContent = [
  { type: "image" as const, item: portfolioItems[0]!, angle: 0 },
  { type: "image" as const, item: portfolioItems[1]!, angle: 72 },
  { type: "note" as const, angle: 144, label: "Traços que", accent: "contam." },
  { type: "image" as const, item: portfolioItems[2]!, angle: 216 },
  { type: "note" as const, angle: 288, label: "Camisetas em", accent: "lançamento." },
];

export function OrbitHero() {
  return (
    <section className="hero-section grain" aria-labelledby="hero-title">
      <div className="hero-copy section-shell enter-up">
        <span className="eyebrow justify-center">Cianorte · Paraná · Brasil</span>
        <h1 id="hero-title" className="hero-title display-title">
          <span>Arte autoral</span>
          <span className="accent">na pele.</span>
        </h1>
      </div>

      <p className="hero-side-note">
        Lettering, ilustração e composições pensadas para o seu corpo — não para um catálogo qualquer.
      </p>
      <p className="hero-signature script-note" aria-hidden="true">feito por Yuji</p>

      <div className="hero-scene" aria-label="Retrato ilustrado de Yuji cercado por trabalhos do estúdio">
        <div className="orbit-track" aria-hidden="false">
          {orbitContent.map((content, index) => (
            <div
              className="orbit-item"
              key={content.angle}
              style={{ "--angle": `${content.angle}deg` } as CSSProperties}
            >
              {content.type === "image" ? (
                <Link to="/portfolio" className="orbit-card" aria-label={`Ver ${content.item.title} no portfólio`}>
                  <img src={content.item.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
                </Link>
              ) : (
                <Link to={content.angle === 288 ? "/camisetas" : "/orcamento"} className="orbit-card orbit-note">
                  <span>{content.label}</span>
                  <strong>{content.accent}</strong>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>

        <figure className="hero-portrait">
          <img src={artistImage} alt="Retrato ilustrado do tatuador Yuji John Kaneda" fetchPriority="high" />
          <figcaption>Yuji Studio Tattoo</figcaption>
        </figure>
      </div>

      <div className="hero-actions section-shell enter-up enter-delay">
        <Link to="/orcamento" className="button-primary">
          Pedir orçamento <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
        <Link to="/portfolio" className="button-outline">
          Ver trabalhos <ArrowDownRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default OrbitHero;
