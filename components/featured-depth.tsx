"use client";

import Image from "next/image";
import { Snowflake } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { figureTexture, makeFragments } from "./figure-dissolve";

type DepthProps = { src: string; mask?: string; alt: string };

function orient(event: PointerEvent<HTMLDivElement>) {
  if (!event.isPrimary || (event.pointerType !== "mouse" && !event.buttons)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const stage = event.currentTarget;
  const rect = stage.getBoundingClientRect();
  const axis = (value: number) => Math.max(-1, Math.min(1, value * 2 - 1));
  stage.style.setProperty("--dx", String(axis((event.clientX - rect.left) / rect.width)));
  stage.style.setProperty("--dy", String(axis((event.clientY - rect.top) / rect.height)));
}

function settle(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--dx");
  event.currentTarget.style.removeProperty("--dy");
}

export function FeaturedDepth({ src, mask, alt }: DepthProps) {
  const [shown, setShown] = useState({ src, mask, alt });
  const pendingHandoff = useRef<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!canvas || !img) return;
    if (shown.src === src && canvas.hidden) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let frame = 0;
    // Keep the fully assembled canvas visible until React has committed the
    // destination image and that exact DOM image is ready to paint.
    if (pendingHandoff.current === src && shown.src === src) {
      const reveal = () => {
        if (cancelled) return;
        frame = requestAnimationFrame(() => {
          img.style.opacity = "";
          canvas.hidden = true;
          pendingHandoff.current = null;
        });
      };
      void img.decode().then(reveal, reveal);
      return () => { cancelled = true; cancelAnimationFrame(frame); };
    }
    pendingHandoff.current = null;
    const finish = () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      pendingHandoff.current = canvas.hidden ? null : src;
      setShown({ src, mask, alt });
    };
    if (preference.matches) { finish(); return; }
    const run = async () => {
      const [old, next] = await Promise.all([figureTexture(shown.src, shown.mask), figureTexture(src, mask)]);
      if (cancelled) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) { finish(); return; }
      const width = canvas.parentElement!.clientWidth;
      const height = canvas.parentElement!.clientHeight;
      if (!width || !height) { finish(); return; }
      let snapshot: HTMLCanvasElement | undefined;
      if (!canvas.hidden) {
        snapshot = document.createElement("canvas");
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext("2d")?.drawImage(canvas, 0, 0);
      }
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.scale(ratio, ratio);
      const fit = (texture: HTMLCanvasElement) => {
        const scale = Math.min(img.clientWidth / texture.width, height / texture.height);
        const w = texture.width * scale, h = texture.height * scale;
        return makeFragments(texture, (width - w) / 2, (height - h) / 2, w, h);
      };
      const leave = snapshot ? makeFragments(snapshot, 0, 0, width, height) : fit(old);
      const enter = fit(next);
      const start = performance.now();
      const paint = (now: number) => {
        const t = Math.min(1, (now - start) / 1500);
        ctx.clearRect(0, 0, width, height);
        leave(ctx, Math.min(1, t / .76), -1);
        enter(ctx, Math.min(1, (1 - t) / .82), 1);
        canvas.hidden = false;
        img.style.opacity = "0";
        if (t === 1) finish();
        else frame = requestAnimationFrame(paint);
      };
      paint(start);
    };
    void run().catch(() => { if (!cancelled) finish(); });
    preference.addEventListener("change", finish);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", finish);
    };
  }, [src, mask, alt, shown]);

  return (
    <div className="featured-depth" data-reveal onPointerMove={orient} onPointerDown={orient}
      onPointerLeave={settle} onPointerCancel={settle} onPointerUp={settle}>
      <div className="featured-depth-orbit" aria-hidden="true">
        <i><Snowflake strokeWidth={1.8} /></i>
      </div>
      <div className="featured-depth-subject">
        <Image ref={imageRef} src={shown.src} alt={shown.alt} width={840} height={1140} draggable={false}
          style={shown.mask ? { "--figure-mask": `url("${shown.mask}")` } as CSSProperties : undefined} />
        <canvas ref={canvasRef} hidden aria-hidden="true" />
      </div>
    </div>
  );
}
