"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";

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
  return (
    <div className="featured-depth" data-reveal onPointerMove={orient} onPointerDown={orient}
      onPointerLeave={settle} onPointerCancel={settle} onPointerUp={settle}>
      <div className="featured-depth-orbit" aria-hidden="true" />
      <div className="featured-depth-subject">
        <Image src={src} alt={alt} width={840} height={1140} draggable={false}
          style={mask ? { "--figure-mask": `url("${mask}")` } as CSSProperties : undefined} />
      </div>
    </div>
  );
}
