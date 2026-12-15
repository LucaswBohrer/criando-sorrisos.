"use client";

/**
 * Tratamentos — autoria: Lucas Bohrer (2026), esboço conceito.
 * Explorador simples por objetivo: lista à esquerda, detalhe à direita.
 */
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { CATEGORIAS, TRATAMENTOS, type Categoria } from "@/data/site";

export default function Tratamentos({
  onEscolher,
}: {
  onEscolher: (id: string) => void;
}) {
  const [categoria, setCategoria] = useState<Categoria>("Reabilitar");
  const [ativoId, setAtivoId] = useState("implantes");
  const reduce = useReducedMotion();

  const daCategoria = TRATAMENTOS.filter((t) => t.categoria === categoria);
  const ativo = TRATAMENTOS.find((t) => t.id === ativoId) ?? daCategoria[0];

  const trocarCategoria = (c: Categoria) => {
    setCategoria(c);
    const primeiro = TRATAMENTOS.find((t) => t.categoria === c);
    if (primeiro) setAtivoId(primeiro.id);
  };

  return (
    <section id="tratamentos" className="bg-papel text-tinta">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre-profundo uppercase">
            Tratamentos
          </p>
          <h2 className="mt-5 max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
            Comece pelo que você quer resolver.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Objetivo do tratamento"
            className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-b border-tinta/15"
          >
            {CATEGORIAS.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={categoria === c}
                onClick={() => trocarCategoria(c)}
                className={`-mb-px min-h-11 border-b-2 px-1 py-3 text-[15px] font-semibold transition-colors ${
                  categoria === c
                    ? "border-cobre text-tinta"
                    : "border-transparent text-tinta/50 hover:text-tinta"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal delay={0.05}>
            <ul>
              {daCategoria.map((t) => (
                <li key={t.id} className="border-b border-tinta/10">
                  <button
                    type="button"
                    onClick={() => setAtivoId(t.id)}
                    aria-pressed={ativo.id === t.id}
                    className={`flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold transition-colors ${
                      ativo.id === t.id
                        ? "text-cobre-profundo"
                        : "text-tinta/75 hover:text-tinta"
                    }`}
                  >
                    {t.nome}
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 transition-opacity ${
                        ativo.id === t.id ? "opacity-100" : "opacity-25"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={ativo.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="lg:pt-4"
              >
                <h3 className="text-3xl leading-tight font-extrabold tracking-tight">
                  {ativo.nome}
                </h3>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-tinta/75">
                  {ativo.resumo}
                </p>
                <button
                  type="button"
                  onClick={() => onEscolher(ativo.id)}
                  className="mt-8 inline-flex min-h-12 items-center gap-2 bg-marinho px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-cobre hover:text-noite"
                >
                  Quero avaliar
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
                <p className="mt-5 text-sm text-tinta/55">
                  Sem tabela de preço: as condições são apresentadas na
                  avaliação, com o plano do seu caso.
                </p>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
