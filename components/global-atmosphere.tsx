"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
const scrambleGlyphs = "未命名档案角色世界图像记录／·01ARCHIVE";

export function GlobalAtmosphere() {
  const pathname = usePathname();
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const cleanup: Array<() => void> = [];

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = "true";
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.18 },
    );

    document.querySelectorAll<HTMLElement>("[data-text-reveal]").forEach((element) => {
      if (element.querySelector("[data-typo]")) {
        element.dataset.visible = "true";
        delete element.dataset.revealPending;
        return;
      }
      const isBelowFold = element.getBoundingClientRect().top > window.innerHeight * 0.88;
      if (reduceMotion || !isBelowFold) {
        element.dataset.visible = "true";
        delete element.dataset.revealPending;
      } else {
        element.dataset.revealPending = "true";
        revealObserver.observe(element);
      }
    });
    cleanup.push(() => revealObserver.disconnect());

    const scramble = (element: HTMLElement) => {
      if (reduceMotion || element.dataset.scrambling === "true") return;
      const original = element.dataset.originalText ?? element.textContent ?? "";
      element.dataset.originalText = original;
      element.setAttribute("aria-label", original);
      element.dataset.scrambling = "true";
      let frameIndex = 0;
      const total = Math.max(12, original.length * 2);
      const timer = window.setInterval(() => {
        const revealed = Math.floor((frameIndex / total) * original.length);
        element.textContent = [...original]
          .map((character, index) => {
            if (/\s/.test(character) || index < revealed) return character;
            return scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
          })
          .join("");
        frameIndex += 1;
        if (frameIndex > total) {
          window.clearInterval(timer);
          element.textContent = original;
          element.dataset.scrambling = "false";
        }
      }, 32);
    };

    const scrambleTargets = document.querySelectorAll<HTMLElement>("[data-scramble]");
    const scrambleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          scramble(entry.target as HTMLElement);
          scrambleObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.55 },
    );
    scrambleTargets.forEach((element) => {
      scrambleObserver.observe(element);
      const onEnter = () => scramble(element);
      element.addEventListener("pointerenter", onEnter);
      cleanup.push(() => element.removeEventListener("pointerenter", onEnter));
    });
    cleanup.push(() => scrambleObserver.disconnect());

    if (!finePointer || reduceMotion) return () => cleanup.forEach((fn) => fn());

    const magneticTargets = document.querySelectorAll<HTMLElement>(
      "[data-magnetic], .site-nav a, .theme-toggle, .text-link, .archive-gateway-link",
    );
    magneticTargets.forEach((element) => {
      element.classList.add("magnetic-target");
      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty("--magnetic-x", `${x * 9}px`);
        element.style.setProperty("--magnetic-y", `${y * 7}px`);
      };
      const onLeave = () => {
        element.style.setProperty("--magnetic-x", "0px");
        element.style.setProperty("--magnetic-y", "0px");
      };
      element.addEventListener("pointermove", onMove);
      element.addEventListener("pointerleave", onLeave);
      cleanup.push(() => {
        element.classList.remove("magnetic-target");
        element.removeEventListener("pointermove", onMove);
        element.removeEventListener("pointerleave", onLeave);
      });
    });

    const tiltTargets = document.querySelectorAll<HTMLElement>("[data-tilt-card]");
    tiltTargets.forEach((element) => {
      element.classList.add("tilt-card");
      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty("--tilt-rx", `${y * -4}deg`);
        element.style.setProperty("--tilt-ry", `${x * 5}deg`);
        element.style.setProperty("--tilt-glow-x", `${(x + 0.5) * 100}%`);
        element.style.setProperty("--tilt-glow-y", `${(y + 0.5) * 100}%`);
      };
      const onLeave = () => {
        element.style.setProperty("--tilt-rx", "0deg");
        element.style.setProperty("--tilt-ry", "0deg");
      };
      element.addEventListener("pointermove", onMove);
      element.addEventListener("pointerleave", onLeave);
      cleanup.push(() => {
        element.classList.remove("tilt-card");
        element.removeEventListener("pointermove", onMove);
        element.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => cleanup.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
