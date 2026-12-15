/**
 * Screenshots de avaliação de layout (desktop 1440 + mobile 390),
 * teste do agendamento e checagem de overflow/console.
 * Uso: node scripts/screenshots.mjs [url]
 */
import { createRequire } from "node:module";

const require = createRequire(
  "/home/hatch/workspace/youtube-automation/package.json",
);
const { chromium } = require("playwright-core");

const BASE = process.argv[2] ?? "http://localhost:3210";
const OUT =
  "/home/hatch/workspace/prospeccao/criando-sorrisos/layout-screenshots-v3";

const SECOES = [
  ["01-hero", "#inicio"],
  ["02-tratamentos", "#tratamentos"],
  ["03-fluxo-digital", "#fluxo-digital"],
  ["04-equipe", "#equipe"],
  ["05-agendamento", "#agendar"],
  ["06-local-duvidas", "#localizacao"],
  ["07-footer", "footer"],
];

async function capturar(browser, nome, viewport, isMobile) {
  const page = await browser.newPage({ viewport, isMobile, hasTouch: isMobile });
  const erros = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") erros.push(msg.text());
  });
  page.on("pageerror", (err) => erros.push(String(err)));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  for (const [arquivo, seletor] of SECOES) {
    await page.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ block: "start" });
    }, seletor);
    await page.waitForTimeout(750);
    await page.screenshot({ path: `${OUT}/${nome}-${arquivo}.png` });
  }

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  console.log(`${nome}: overflow horizontal = ${overflow}px`);
  console.log(`${nome}: erros de console = ${JSON.stringify(erros)}`);
  return page;
}

const browser = await chromium.launch({
  executablePath:
    "/home/hatch/.cache/ms-playwright/chromium-1243/chrome-linux/chrome",
  args: ["--no-sandbox"],
});

// Desktop + interações
const desktop = await capturar(browser, "desktop", { width: 1440, height: 900 }, false);

// Explorador: trocar categoria, escolher Invisalign e pré-selecionar
await desktop.evaluate(() =>
  document.querySelector("#tratamentos")?.scrollIntoView(),
);
await desktop.waitForTimeout(600);
await desktop.getByRole("tab", { name: "Alinhar" }).click();
await desktop.waitForTimeout(500);
await desktop.screenshot({ path: `${OUT}/desktop-08-tratamentos-alinhar.png` });
await desktop.getByRole("button", { name: /Quero avaliar/ }).click();
await desktop.waitForTimeout(1200);

// Agendamento: preencher e conferir a mensagem/link
await desktop.getByRole("button", { name: "Alinhar os dentes" }).click();
await desktop.getByRole("button", { name: "Quarta", exact: true }).click();
await desktop.getByRole("button", { name: "Tarde", exact: true }).click();
await desktop.getByLabel(/Seu nome/).fill("Lucas");
await desktop.waitForTimeout(600);
await desktop.evaluate(() =>
  document.querySelector("#agendar")?.scrollIntoView(),
);
await desktop.waitForTimeout(700);
await desktop.screenshot({ path: `${OUT}/desktop-09-agendamento-preenchido.png` });

const href = await desktop
  .getByRole("link", { name: /Enviar para o WhatsApp da clínica/ })
  .getAttribute("href");
console.log(`WA_HREF=${href}`);
console.log(`WA_MSG=${decodeURIComponent(href.split("text=")[1])}`);

// Mobile + menu aberto
const mobile = await capturar(browser, "mobile", { width: 390, height: 844 }, true);
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.waitForTimeout(500);
await mobile.getByRole("button", { name: "Abrir menu" }).click();
await mobile.waitForTimeout(900);
await mobile.screenshot({ path: `${OUT}/mobile-08-menu-aberto.png` });

await browser.close();
console.log("OK");
