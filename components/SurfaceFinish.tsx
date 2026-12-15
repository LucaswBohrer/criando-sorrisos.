"use client";

import { useEffect, useRef } from "react";

/**
 * Acabamento de superfície do conceito: textura diagonal gerada em runtime
 * sobre canvas + selo fixo de identificação do esboço.
 * Camadas de autoria documentadas no README ("Autoria e remoção").
 */

const GLYPH = "Lucas Bohrer · Esboço conceito";
const TINT = "227, 210, 196";

function paintFinish(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = "600 22px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";

  const stepX = 620;
  const stepY = 400;
  let seed = 11;
  const jitter = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };

  for (let row = -1; row * stepY < height + stepY; row += 1) {
    for (let col = -1; col * stepX < width + stepX; col += 1) {
      const x = col * stepX + (row % 2 === 0 ? 0 : stepX / 2);
      const y = row * stepY;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((-24 + jitter() * 3.2) * (Math.PI / 180));
      ctx.transform(1, jitter() * 0.045, jitter() * 0.03, 1 + jitter() * 0.05, 0, 0);
      ctx.fillStyle = `rgba(${TINT}, ${0.038 + Math.abs(jitter()) * 0.02})`;
      ctx.fillText(GLYPH, jitter() * 14, jitter() * 10);
      ctx.restore();
    }
  }
}

export default function SurfaceFinish() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    paintFinish(canvas);
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => paintFinish(canvas), 160);
    };
    window.addEventListener("resize", onResize);

    console.log(
      "%c◠ Criando Sorrisos — site conceito%c\nAutoria: Lucas Bohrer · Esboço de prospecção, uso comercial somente mediante contrato.",
      "font-size:15px;font-weight:700;color:#C6AB9A",
      "font-size:12px;color:#CF804F",
    );

    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        aria-hidden="true"
        className="font-mono2 pointer-events-none fixed bottom-4 left-4 z-[80] flex items-center gap-2 border border-champanhe/60 bg-noite/92 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-champanhe-claro shadow-[0_10px_30px_rgba(0,0,0,.45)] backdrop-blur sm:text-[10px]"
      >
        <svg width="16" height="9" viewBox="0 0 16 9" aria-hidden="true">
          <path
            d="M1 1.5 Q8 9 15 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        Esboço conceito · Lucas Bohrer
      </div>
    </>
  );
}
