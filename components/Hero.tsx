"use client";

/**
 * Hero — autoria: Lucas Bohrer (2026), esboço conceito.
 * Um único momento gráfico: o arco do logo, desenhado limpo,
 * com o feixe de escaneamento varrendo devagar.
 */
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { CLINICA, WA_GERAL } from "@/data/site";

function Arco() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden="true">
      <svg viewBox="0 0 520 340" className="w-full" role="presentation">
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M ${40 + i * 34} 40 Q 260 ${330 - i * 26} ${480 - i * 34} 40`}
            fill="none"
            stroke={i === 1 ? "#CF804F" : "#C6AB9A"}
            strokeOpacity={i === 1 ? 0.95 : 0.55 - i * 0.1}
            strokeWidth={i === 1 ? 2.5 : 1.5}
            strokeLinecap="round"
          />
        ))}
        <line x1="40" y1="40" x2="480" y2="40" stroke="#C2BCF2" strokeOpacity="0.25" strokeDasharray="2 6" />
      </svg>
      {/* Feixe de escaneamento sobre o arco. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="scan-beam absolute inset-x-6 top-1/2 h-px bg-pervinca/70 shadow-[0_0_18px_2px_rgba(194,188,242,0.45)]" />
      </div>
      <p className="font-mono2 -mt-6 text-center text-[11px] tracking-[0.14em] text-white/45 uppercase">
        O arco do logo, redesenhado
      </p>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const entrada = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] as const },
  });

  return (
    <section id="inicio" className="bg-noite">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pt-40 pb-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-48 lg:pb-32">
        <div>
          <motion.p
            {...entrada(0)}
            className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre uppercase"
          >
            Implantes · Invisalign · Laminados
          </motion.p>
          <motion.h1
            {...entrada(0.08)}
            className="mt-6 text-5xl leading-[1.02] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Precisão antes
            <span className="block text-champanhe">da intervenção.</span>
          </motion.h1>
          <motion.p
            {...entrada(0.16)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Na Criando Sorrisos, o tratamento é desenhado antes de ser
            executado: escaneamento digital, foto inicial e mock-up para
            você aprovar o plano — sem moldagem convencional.
          </motion.p>
          <motion.div {...entrada(0.24)} className="mt-10 flex flex-wrap gap-3">
            <a
              href={WA_GERAL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-13 items-center gap-2 bg-cobre px-7 py-3.5 text-base font-bold text-noite transition-colors hover:bg-champanhe"
            >
              Agendar avaliação
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#tratamentos"
              className="inline-flex min-h-13 items-center gap-2 border border-white/25 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-champanhe hover:text-champanhe-claro"
            >
              Ver tratamentos
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.p
            {...entrada(0.32)}
            className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/65"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Star size={15} className="fill-cobre text-cobre" aria-hidden="true" />
              {CLINICA.notaGoogle} no Google
            </span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>{CLINICA.avaliacoesGoogle} avaliações</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>desde {CLINICA.desde}</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>atendimento particular</span>
          </motion.p>
        </div>

        <motion.div {...entrada(0.2)}>
          <Arco />
        </motion.div>
      </div>
    </section>
  );
}
