/**
 * Criando Sorrisos Clínica Odontológica — site conceito.
 * Autoria: Lucas Bohrer (2026). Esboço de prospecção;
 * uso comercial somente mediante contrato com o autor.
 *
 * Conteúdo a partir de fontes públicas verificadas em 14/12/2026
 * (pesquisa.md). Sem preços, sem depoimentos inventados.
 */

export const CLINICA = {
  nome: "Criando Sorrisos",
  cidade: "Campo Bom/RS",
  endereco: "Rua Osvaldo Cruz, 30 — Bela Vista, Campo Bom/RS",
  whatsappDisplay: "(51) 3598-4878",
  whatsappNumero: "555135984878",
  instagram: "@clinicacriandosorrisos",
  instagramUrl: "https://www.instagram.com/clinicacriandosorrisos/",
  notaGoogle: "5,0",
  avaliacoesGoogle: 37,
  desde: 2014,
  horario: "Segunda a sexta, 8h–12h e 13h–18h30",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Osvaldo+Cruz%2C+30%2C+Bela+Vista%2C+Campo+Bom%2FRS",
} as const;

export function waLink(mensagem: string): string {
  return `https://wa.me/${CLINICA.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

export const WA_GERAL = waLink(
  "Olá! Vi o site da Criando Sorrisos e gostaria de agendar uma avaliação.",
);

export type Categoria =
  | "Reabilitar"
  | "Alinhar"
  | "Estética do sorriso"
  | "Cuidar e prevenir";

export interface Tratamento {
  id: string;
  nome: string;
  categoria: Categoria;
  resumo: string;
}

export const CATEGORIAS: Categoria[] = [
  "Reabilitar",
  "Alinhar",
  "Estética do sorriso",
  "Cuidar e prevenir",
];

export const TRATAMENTOS: Tratamento[] = [
  {
    id: "implantes",
    nome: "Implantes e reabilitação oral",
    categoria: "Reabilitar",
    resumo:
      "Repor dentes perdidos e reconstruir o sorriso como um todo — saúde, função e estética planejadas juntas, com prévia do resultado antes de intervir.",
  },
  {
    id: "protocolo-zirconia",
    nome: "Protocolo em zircônia",
    categoria: "Reabilitar",
    resumo:
      "Arcada fixa sobre implantes, planejada por escaneamento digital, sem moldagem convencional com massa.",
  },
  {
    id: "proteses",
    nome: "Próteses e coroas cerâmicas",
    categoria: "Reabilitar",
    resumo:
      "Coroas cerâmicas metal free com mock-up: você enxerga a proposta no próprio sorriso antes da peça definitiva.",
  },
  {
    id: "cirurgia-oral",
    nome: "Cirurgia oral menor",
    categoria: "Reabilitar",
    resumo:
      "Enxertos ósseos, extração de sisos e procedimentos cirúrgicos dentro do planejamento reabilitador.",
  },
  {
    id: "invisalign",
    nome: "Ortodontia Invisalign",
    categoria: "Alinhar",
    resumo:
      "Alinhadores transparentes e removíveis para corrigir a posição dos dentes com discrição, com planejamento digital do movimento.",
  },
  {
    id: "bruxismo",
    nome: "Placas de bruxismo",
    categoria: "Alinhar",
    resumo:
      "Placa personalizada e manejo do bruxismo olhando o conjunto: desgaste, sono e estresse.",
  },
  {
    id: "laminados",
    nome: "Laminados, facetas e lentes",
    categoria: "Estética do sorriso",
    resumo:
      "Lâminas cerâmicas finas que redesenham forma, cor e proporção. Com fluxo digital, a clínica já concluiu caso de faceta em duas consultas.",
  },
  {
    id: "clareamento",
    nome: "Clareamento dental",
    categoria: "Estética do sorriso",
    resumo:
      "Em consultório ou caseiro com moldeiras — a via é escolhida depois de avaliar esmalte e sensibilidade.",
  },
  {
    id: "resinas",
    nome: "Resinas e restaurações estéticas",
    categoria: "Estética do sorriso",
    resumo:
      "Reconstruções em resina que devolvem forma e cor com aspecto natural, dente a dente.",
  },
  {
    id: "harmonizacao",
    nome: "Harmonização orofacial e Botox",
    categoria: "Estética do sorriso",
    resumo:
      "Procedimentos faciais que complementam o desenho do sorriso, sempre a partir de avaliação individual.",
  },
  {
    id: "gengivoplastia",
    nome: "Gengivoplastia",
    categoria: "Estética do sorriso",
    resumo:
      "Correção do contorno da gengiva para equilibrar a proporção entre dente e gengiva.",
  },
  {
    id: "endodontia",
    nome: "Endodontia (tratamento de canal)",
    categoria: "Cuidar e prevenir",
    resumo:
      "Tratamento de canal com especialista, para sair da dor preservando o dente natural sempre que possível.",
  },
  {
    id: "periodontia",
    nome: "Periodontia (saúde da gengiva)",
    categoria: "Cuidar e prevenir",
    resumo:
      "Cuidado com gengiva e osso que sustentam os dentes — a base de qualquer reabilitação duradoura.",
  },
  {
    id: "limpeza",
    nome: "Limpeza e revisão periódica",
    categoria: "Cuidar e prevenir",
    resumo:
      "Profilaxia e revisão para diagnosticar cedo, antes que um problema pequeno vire grande.",
  },
];

export const EQUIPE = [
  {
    iniciais: "FM",
    nome: "Dr. Fábio Cristiano Müller",
    papel: "Cirurgião-dentista · CRO-RS 13620",
    texto:
      "À frente dos casos de implantes, laminados e cirurgias, e das conversas públicas da clínica sobre fluxo digital e bruxismo.",
  },
  {
    iniciais: "AG",
    nome: "Dra. Anelise Grasel",
    papel: "Cirurgiã-dentista · Especialista em Endodontia",
    texto:
      "Responsável pelo tratamento de canal e parceira nas conversas sobre bruxismo e saúde integral do sorriso.",
  },
] as const;

export const FAQ = [
  {
    pergunta: "A clínica atende convênios?",
    resposta:
      "O atendimento é particular. As condições do seu caso são conversadas na avaliação, com transparência, antes de qualquer decisão.",
  },
  {
    pergunta: "Quanto custa um implante, Invisalign ou laminado?",
    resposta:
      "Não existe preço de tabela para tratamento individualizado: depende do exame e do planejamento. Na avaliação, a clínica monta o plano e apresenta as condições.",
  },
  {
    pergunta: "Preciso fazer moldagem com aquela massa?",
    resposta:
      "Em muitos casos, não. A clínica trabalha com escaneamento digital intraoral — inclusive no protocolo em zircônia, já executado sem moldagem convencional.",
  },
  {
    pergunta: "Consigo ver como meu sorriso vai ficar antes?",
    resposta:
      "Sim. A clínica trabalha com foto inicial e mock-up: você enxerga a proposta e aprova o plano antes de intervir.",
  },
] as const;

export const OBJETIVOS = [
  "Voltar a mastigar bem",
  "Alinhar os dentes",
  "Melhorar a estética do sorriso",
  "Sair da dor",
  "Prevenção e revisão",
  "Ainda não sei, quero avaliar",
] as const;

export const DIAS = [
  "Segunda",
  "Terça",
  "Quarta",
  "Quinta",
  "Sexta",
  "Primeiro horário possível",
] as const;

export const PERIODOS = ["Manhã", "Tarde", "Qualquer período"] as const;
