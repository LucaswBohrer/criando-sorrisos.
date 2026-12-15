"use client";

/**
 * Criando Sorrisos — página conceito.
 * Autoria: Lucas Bohrer (2026). Esboço de prospecção;
 * uso comercial somente mediante contrato com o autor.
 */
import { useCallback, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Tratamentos from "@/components/Tratamentos";
import FluxoDigital from "@/components/FluxoDigital";
import Equipe from "@/components/Equipe";
import Agendamento from "@/components/Agendamento";
import { Footer, LocalEDuvidas } from "@/components/Fim";

export default function Page() {
  const [tratamentoId, setTratamentoId] = useState("implantes");

  const escolherTratamento = useCallback((id: string) => {
    setTratamentoId(id);
    document
      .getElementById("agendar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tratamentos onEscolher={escolherTratamento} />
        <FluxoDigital />
        <Equipe />
        <Agendamento
          tratamentoId={tratamentoId}
          setTratamentoId={setTratamentoId}
        />
        <LocalEDuvidas />
      </main>
      <Footer />
    </>
  );
}
