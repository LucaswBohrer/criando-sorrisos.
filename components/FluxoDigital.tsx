"use client";

/**
 * Fluxo digital — autoria: Lucas Bohrer (2026), esboço conceito.
 * Três passos, uma linha cada. Nada além disso.
 */
import Reveal from "./Reveal";

const PASSOS = [
  {
    numero: "1",
    titulo: "Escaneamento",
    texto:
      "Sua boca é registrada digitalmente, sem moldagem convencional com massa.",
  },
  {
    numero: "2",
    titulo: "Planejamento e prévia",
    texto:
      "Foto inicial e mock-up mostram o resultado antes de qualquer intervenção. Você aprova o plano.",
  },
  {
    numero: "3",
    titulo: "Execução precisa",
    texto:
      "Com o desenho aprovado, a execução segue o planejado — como o protocolo em zircônia e a faceta concluída em duas consultas.",
  },
] as const;

export default function FluxoDigital() {
  return (
    <section id="fluxo-digital" className="bg-marinho">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre uppercase">
            Fluxo digital
          </p>
          <h2 className="mt-5 max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl">
            Você vê o sorriso antes dele existir.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-10">
          {PASSOS.map((passo, i) => (
            <Reveal key={passo.numero} delay={i * 0.1}>
              <p className="text-6xl font-extrabold text-champanhe/35">
                {passo.numero}
              </p>
              <h3 className="mt-5 text-xl font-bold text-white">
                {passo.titulo}
              </h3>
              <p className="mt-3 max-w-xs leading-relaxed text-white/70">
                {passo.texto}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
