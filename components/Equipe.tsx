"use client";

/** Equipe — autoria: Lucas Bohrer (2026), esboço conceito. */
import Reveal from "./Reveal";
import { EQUIPE } from "@/data/site";

export default function Equipe() {
  return (
    <section id="equipe" className="bg-papel text-tinta">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal>
          <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre-profundo uppercase">
            Quem comanda
          </p>
          <h2 className="mt-5 max-w-2xl text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
            Doze anos de clínica, no mesmo endereço.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 sm:grid-cols-2 sm:gap-10">
          {EQUIPE.map((pessoa, i) => (
            <Reveal key={pessoa.nome} delay={i * 0.1}>
              <div className="flex size-20 items-center justify-center rounded-full bg-marinho text-2xl font-extrabold text-champanhe">
                {pessoa.iniciais}
              </div>
              <h3 className="mt-7 text-2xl font-extrabold tracking-tight">
                {pessoa.nome}
              </h3>
              <p className="font-mono2 mt-2 text-xs font-semibold tracking-[0.12em] text-cobre-profundo uppercase">
                {pessoa.papel}
              </p>
              <p className="mt-4 max-w-md leading-relaxed text-tinta/75">
                {pessoa.texto}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-16 max-w-xl text-sm text-tinta/55">
            Retratos reais da equipe entram com autorização da clínica.
            Nenhuma imagem de paciente neste conceito.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
