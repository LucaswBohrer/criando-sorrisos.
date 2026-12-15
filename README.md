# Criando Sorrisos Clínica Odontológica — site conceito vivo

Projeto de prospecção criado para apresentar uma experiência digital completa
para a Criando Sorrisos, de Campo Bom/RS. Não é um HTML estático: é uma
aplicação React com explorador de tratamentos, fluxo digital em três passos e agendamento de avaliação que monta a mensagem final para o
WhatsApp real da clínica.

**Gate atual: avaliação de layout pelo Lucas. Nada foi pushado ou deployado,
ninguém foi contatado.** Repo sugerido quando autorizado: `criando-sorrisos`.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Motion (Framer Motion)
- Lucide React

## Direção de identidade v3: clean e autêntico

Histórico: a v1 (porcelana clara + serifada elegante) foi rejeitada como
genérica; a v2 (prancha clínica escura, cotas, códigos, fichas) passou do
ponto — "muita informação, muito poluído". A v3 busca o equilíbrio:

- **Respiro**: uma ideia por tela, hierarquia óbvia, seções alternando
  marinho profundo e papel claro, muito espaço vazio.
- **Corte**: saíram grade de blueprint, cotas/miras, códigos de tratamento,
  fichas sistema/entrada/decisão, registro público detalhado, prova social
  separada, botão flutuante e FAQ longo (6 → 4 perguntas).
- **Autenticidade que ficou**: logo real no header/footer, o arco do logo
  como único momento gráfico (hero, com feixe de escaneamento sutil),
  5,0★/37 avaliações, desde 2014, CRO-RS 13620, endereço e WhatsApp reais.
- **Estrutura enxuta**: hero → tratamentos (explorador por objetivo) →
  fluxo digital em 3 passos → equipe → agendamento → local + FAQ curto.
- Tipografia limpa (Archivo, caixa mista) com tensão pontual; mono só nos
  dados que importam (eyebrows, CRO, WhatsApp).

Diferente dos outros conceitos: sem xadrez/latão/marquee (Patriarca) e sem
papel pautado/carimbo/ficha (ATIVA).

## Paleta — método @jorgedaweb (proporção áurea)

A conta foi feita a partir das duas cores reais da marca:

**Tentativa 1 — principal azul-marinho `#222A51`** (H 229,8° S 58,0% V 31,8%):

- destaque = matiz −137,5° = 92,3°, brilho 95% → `#A7F266` (verde-lima ácido)
- claro = saturação 61,8%, brilho 81% → `#4F65CF` (azul clínico vivo)
- escuro = brilho × 0,382 = 12,1% → `#0D101F` (noite)

O destaque lima destruiria a identidade premium marinho + dourado rosé e é
um clichê visual. Conta rejeitada como principal.

**Tentativa 2 — principal dourado rosé/champanhe `#C6AB9A`** (amostrado dos
pixels quentes do logo real; H 23,2° S 22,2% V 77,6%):

- destaque = matiz −137,5° = 245,7°, brilho 95% → `#C2BCF2` (pervinca)
- claro = saturação 61,8%, brilho 81% → `#CF804F` (cobre)
- escuro = brilho × 0,382 = 29,6% → `#4C413B` (umbra quente)

O destaque pervinca fica a apenas 15,9° do matiz do marinho da marca
(229,8°): a dupla marinho + champanhe já nasce perto da harmonia do ângulo
áureo. **Decisão:** derivação a partir do champanhe; o marinho real
`#222A51` vira o campo dominante na v2, o champanhe e o cobre viram tinta
e ação sobre ele, a pervinca vira luz de instrumento e a umbra fica como
tom quente de apoio. Tons de acessibilidade documentados
nos tokens (`app/globals.css`): cobre profundo `#9C5A30` para texto pequeno
sobre fundo claro.

## Conteúdo e limites do conceito

Dados públicos verificados em 14/12/2026 (`../pesquisa.md`): 5,0★ com 37
avaliações no Google, cadastro CNES desde 2014, 1.571 seguidores, endereço
Rua Osvaldo Cruz, 30, Bela Vista, Campo Bom/RS, WhatsApp (51) 3598-4878.

- Equipe apresentada: Dr. Fábio Cristiano Müller (CRO-RS 13620) e Dra.
  Anelise Grasel (especialista em Endodontia). Equipe histórica de 2019 não
  é apresentada como atual.
- Horários do Google/Facebook (seg–sex 8h–12h e 13h–18h30) com ressalva
  visível de confirmação, porque o CNES diverge. Sem status "aberto agora".
- Atendimento particular, sem convênios. Nenhum preço ou parcelamento é
  prometido porque nada é público.
- Sem odontopediatria, sedação, psicologia ou nutrição: sem evidência
  suficiente nas fontes.
- Nenhuma foto falsa: só o avatar/logo real (150×150) como carimbo pequeno.
  Fotos de espaço/equipe entram com autorização da clínica.

## Rodar localmente

```bash
npm install
npm run dev
```

## Validar

```bash
npm run lint
npm run typecheck
npm run build
```

## Autoria e remoção (nota do autor)

Projeto de autoria de **Lucas Bohrer** — esboço conceito de prospecção.
Uso comercial somente mediante contrato (ver `LICENSE`).

Camadas de identificação de autoria, para remover quando o cliente fechar:

1. **Canvas diagonal + selo fixo** — `components/SurfaceFinish.tsx`
   (importado em `app/layout.tsx`). Remover o componente e o import.
2. **Meta tags de autor/copyright** — campo `authors`/`creator`/`other`
   em `app/layout.tsx`.
3. **Assinatura no console** — `console.log` dentro de
   `components/SurfaceFinish.tsx` (some junto com o item 1).
4. **Atributo discreto** — `data-conceito="lucas-bohrer"` no `<body>`
   em `app/layout.tsx`.
5. **Comentários de autoria** — topo de `app/layout.tsx`, `app/page.tsx`,
   `components/Hero.tsx`, `components/Tratamentos.tsx`,
   `components/FluxoDigital.tsx`, `components/Agendamento.tsx` e
   `data/site.ts`.
6. **LICENSE** — arquivo na raiz do repo; substituir pela licença do
   contrato fechado.
