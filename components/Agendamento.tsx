"use client";

/**
 * Agendamento — autoria: Lucas Bohrer (2026), esboço conceito.
 * Escolhas simples viram mensagem pronta pro WhatsApp real da clínica.
 */
import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import { CLINICA, DIAS, OBJETIVOS, PERIODOS, TRATAMENTOS, waLink } from "@/data/site";

function Grupo({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-white">{titulo}</legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({
  ativo,
  onClick,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`inline-flex min-h-11 items-center gap-1.5 border px-4 py-2 text-sm font-semibold transition-colors ${
        ativo
          ? "border-cobre bg-cobre text-noite"
          : "border-white/25 text-white/85 hover:border-champanhe hover:text-white"
      }`}
    >
      {ativo && <Check size={15} aria-hidden="true" />}
      {children}
    </button>
  );
}

export default function Agendamento({
  tratamentoId,
  setTratamentoId,
}: {
  tratamentoId: string;
  setTratamentoId: (id: string) => void;
}) {
  const [objetivo, setObjetivo] = useState<string>(OBJETIVOS[5]);
  const [dia, setDia] = useState<string>(DIAS[5]);
  const [periodo, setPeriodo] = useState<string>(PERIODOS[2]);
  const [nome, setNome] = useState("");

  const tratamento = TRATAMENTOS.find((t) => t.id === tratamentoId);

  const mensagem = useMemo(() => {
    const linhas = [
      `Olá! ${nome.trim() ? `Sou ${nome.trim()} e vi` : "Vi"} o site da Criando Sorrisos e gostaria de agendar uma avaliação.`,
      tratamento
        ? `Tenho interesse em: ${tratamento.nome}.`
        : "Ainda não sei qual tratamento é o meu caso.",
      `Meu objetivo: ${objetivo.toLowerCase()}.`,
      dia === "Primeiro horário possível"
        ? `Prefiro o primeiro horário possível, ${periodo.toLowerCase()}.`
        : `Prefiro ${dia.toLowerCase()}, ${periodo.toLowerCase()}.`,
      "Podem me passar os horários disponíveis?",
    ];
    return linhas.join("\n");
  }, [nome, tratamento, objetivo, dia, periodo]);

  return (
    <section id="agendar" className="bg-noite">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre uppercase">
                Avaliação
              </p>
              <h2 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl">
                Monte a mensagem.
                <span className="block text-champanhe">Envie pronta.</span>
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/70">
                Suas escolhas viram uma mensagem completa no WhatsApp da
                clínica. A equipe confirma o horário com você — preferência
                não é reserva, e enviar não gera compromisso.
              </p>
              <p className="font-mono2 mt-8 text-sm text-white/55">
                WhatsApp {CLINICA.whatsappDisplay}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-9">
              <div>
                <label htmlFor="tratamento" className="text-sm font-bold text-white">
                  Tratamento de interesse
                </label>
                <select
                  id="tratamento"
                  value={tratamentoId}
                  onChange={(e) => setTratamentoId(e.target.value)}
                  className="mt-3 min-h-13 w-full border border-white/25 bg-marinho px-4 py-3 text-base text-white"
                >
                  <option value="">Ainda não sei / avaliação geral</option>
                  {TRATAMENTOS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome}
                    </option>
                  ))}
                </select>
              </div>

              <Grupo titulo="Seu objetivo">
                {OBJETIVOS.map((o) => (
                  <Chip key={o} ativo={objetivo === o} onClick={() => setObjetivo(o)}>
                    {o}
                  </Chip>
                ))}
              </Grupo>

              <Grupo titulo="Dia de preferência">
                {DIAS.map((d) => (
                  <Chip key={d} ativo={dia === d} onClick={() => setDia(d)}>
                    {d}
                  </Chip>
                ))}
              </Grupo>

              <Grupo titulo="Período">
                {PERIODOS.map((p) => (
                  <Chip key={p} ativo={periodo === p} onClick={() => setPeriodo(p)}>
                    {p}
                  </Chip>
                ))}
              </Grupo>

              <div>
                <label htmlFor="nome" className="text-sm font-bold text-white">
                  Seu nome{" "}
                  <span className="font-normal text-white/50">(opcional)</span>
                </label>
                <input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Como a clínica pode te chamar?"
                  autoComplete="name"
                  className="mt-3 min-h-13 w-full border border-white/25 bg-marinho px-4 py-3 text-base text-white placeholder:text-white/40"
                />
              </div>

              <div className="border-t border-white/15 pt-8">
                <p className="text-sm font-bold text-white">Sua mensagem</p>
                <pre
                  aria-live="polite"
                  className="mt-4 border border-white/15 bg-marinho/60 px-5 py-4 font-sans text-[15px] leading-relaxed break-words whitespace-pre-wrap text-white/85"
                >
                  {mensagem}
                </pre>
                <a
                  href={waLink(mensagem)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 bg-cobre px-7 py-3.5 text-base font-bold text-noite transition-colors hover:bg-champanhe sm:w-auto"
                >
                  Enviar para o WhatsApp da clínica
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <p className="mt-4 text-sm text-white/50">
                  Abre o WhatsApp com a mensagem pronta. Você revisa e envia.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
