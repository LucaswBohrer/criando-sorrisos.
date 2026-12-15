"use client";

/** Header — autoria: Lucas Bohrer (2026), esboço conceito. */
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CLINICA, WA_GERAL } from "@/data/site";
import { LOGO_DATA_URI } from "@/data/logo";

const LINKS = [
  ["Tratamentos", "#tratamentos"],
  ["Equipe", "#equipe"],
  ["Onde fica", "#localizacao"],
] as const;

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        rolou || aberto
          ? "border-b border-white/10 bg-noite/92 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Criando Sorrisos — início">
          {/* Logo real do perfil da clínica. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_DATA_URI}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full object-cover"
          />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-white">
              Criando Sorrisos
            </span>
            <span className="block text-[11px] tracking-wide text-champanhe">
              Clínica odontológica · Campo Bom/RS
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {LINKS.map(([rotulo, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {rotulo}
            </a>
          ))}
          <a
            href={WA_GERAL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 bg-cobre px-5 py-2.5 text-sm font-bold text-noite transition-colors hover:bg-champanhe"
          >
            Agendar avaliação
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          className="inline-flex size-11 items-center justify-center text-white md:hidden"
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {aberto && (
          <motion.nav
            aria-label="Menu móvel"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="border-t border-white/10 px-5 pt-2 pb-6 md:hidden"
          >
            {LINKS.map(([rotulo, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setAberto(false)}
                className="block py-3.5 text-lg font-semibold text-white"
              >
                {rotulo}
              </a>
            ))}
            <a
              href={WA_GERAL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-cobre px-5 py-3 text-base font-bold text-noite"
            >
              Agendar avaliação
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="font-mono2 mt-4 text-xs text-white/60">
              WhatsApp {CLINICA.whatsappDisplay}
            </p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
