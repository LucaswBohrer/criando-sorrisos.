"use client";

/**
 * Local, dúvidas e rodapé — autoria: Lucas Bohrer (2026), esboço conceito.
 */
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { CLINICA, FAQ, WA_GERAL } from "@/data/site";
import { LOGO_DATA_URI } from "@/data/logo";

export function LocalEDuvidas() {
  return (
    <section id="localizacao" className="bg-papel text-tinta">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre-profundo uppercase">
              Onde fica
            </p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight">
              Bela Vista,
              <span className="block">Campo Bom.</span>
            </h2>
            <div className="mt-10 space-y-6 text-[17px] leading-relaxed">
              <p>
                {CLINICA.endereco}
                <br />
                <a
                  href={CLINICA.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cobre-profundo underline-offset-4 hover:underline"
                >
                  Abrir rota no Maps
                </a>
              </p>
              <p>
                {CLINICA.horario}
                <span className="block text-sm text-tinta/55">
                  Horário publicado no Google/Facebook — confirme pelo
                  WhatsApp ao agendar.
                </span>
              </p>
              <p>
                WhatsApp{" "}
                <a
                  href={WA_GERAL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cobre-profundo underline-offset-4 hover:underline"
                >
                  {CLINICA.whatsappDisplay}
                </a>
                <br />
                Instagram{" "}
                <a
                  href={CLINICA.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cobre-profundo underline-offset-4 hover:underline"
                >
                  {CLINICA.instagram}
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="font-mono2 text-[11px] font-semibold tracking-[0.22em] text-cobre-profundo uppercase">
              Dúvidas frequentes
            </p>
            <div className="mt-8">
              {FAQ.map((item) => (
                <details
                  key={item.pergunta}
                  className="group border-b border-tinta/12 py-5 first:border-t"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                    {item.pergunta}
                    <span
                      aria-hidden="true"
                      className="text-2xl leading-none font-light text-cobre-profundo transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl leading-relaxed text-tinta/75">
                    {item.resposta}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-noite">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="flex items-center gap-3">
            {/* Logo real do perfil da clínica. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_DATA_URI}
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="text-base font-bold text-white">Criando Sorrisos</p>
              <p className="text-sm text-white/55">
                Clínica odontológica · Campo Bom/RS · desde {CLINICA.desde}
              </p>
            </div>
          </div>
          <a
            href={WA_GERAL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 bg-cobre px-6 py-3 text-[15px] font-bold text-noite transition-colors hover:bg-champanhe"
          >
            Agendar avaliação
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="font-mono2 mt-14 border-t border-white/10 pt-6 text-[11px] tracking-[0.08em] text-white/40 uppercase">
          {CLINICA.endereco} · WhatsApp {CLINICA.whatsappDisplay}
        </p>
      </div>
    </footer>
  );
}
