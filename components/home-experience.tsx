"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturedDepth } from "./featured-depth";
import type { CharacterMedia } from "@/content/characters/types";
import { siteCopy } from "@/content/site";

const heroImage = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/conservatory.webp`;

type ShowcaseCharacter = {
  characterSlug: string;
  characterNameZh: string;
  characterNameEn?: string;
  characterSummary: string;
  featuredFigure?: CharacterMedia["featuredFigure"];
  characterArtwork?: string;
  characterArtworkAlt?: string;
};

export function HomeExperience({ characters }: { characters: ShowcaseCharacter[] }) {
  const [selected, setSelected] = useState(0);
  const current = characters[selected];
  const { characterSlug, characterNameZh, characterNameEn, characterSummary,
    featuredFigure, characterArtwork, characterArtworkAlt } = current ?? {};
  const root = useRef<HTMLDivElement>(null);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const featuredArtwork = characterArtwork
    ? characterArtwork.startsWith("/")
      ? `${basePath}${characterArtwork}`
      : characterArtwork
    : heroImage;

  useLayoutEffect(() => {
    const container = root.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({
      desktop: "(min-width: 761px)",
      compact: "(max-width: 760px)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions?.reduced) return;
      if (conditions?.desktop) {
        gsap.timeline({
          scrollTrigger: {
            trigger: ".art-hero",
            start: "top top",
            end: "+=55%",
            scrub: 0.45,
            pin: true,
            anticipatePin: 1,
          },
        })
          .to(".hero-art-image", { scale: 1.13, ease: "none" }, 0)
          .to(".hero-title", { y: -20, opacity: 0.12, ease: "none" }, 0)
          .to(".hero-caption, .scroll-cue, .hero-tunnel", { opacity: 0, ease: "none" }, 0);
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: conditions?.desktop ? 20 : 10,
          opacity: 0,
          duration: 0.58,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 96%",
            once: true,
          },
        });
      });
    }, container);

    return () => media.revert();
  }, []);

  return (
    <div className="home-experience" ref={root}>
      <section className="art-hero" aria-labelledby="home-title">
        <div className="hero-art" aria-hidden="true">
          <Image
            className="hero-art-image"
            src={heroImage}
            alt=""
            fill
            sizes="100vw"
            onLoad={() => root.current?.setAttribute("data-art-ready", "true")}
            priority
          />
          <div className="hero-art-haze" />
        </div>

        <div className="hero-tunnel" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="hero-title">
          <p className="hero-kicker">{siteCopy.home.classification}</p>
          <h1 id="home-title">
            <span className="hero-title-line">{siteCopy.identity.zh}</span>
            <i className="hero-lockup-rule" aria-hidden="true"><b /></i>
            <strong className="hero-title-line">{siteCopy.identity.en}</strong>
          </h1>
        </div>

        <div className="hero-caption">
          <span>{siteCopy.home.imagePlaceholder}</span>
          <small>{siteCopy.home.imagePlaceholderEn}</small>
        </div>

        <div className="hero-folio" aria-hidden="true">
          <span>NO. 001</span>
          <i />
          <span>MMXXVI</span>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span>{siteCopy.home.scroll}</span>
          <i />
        </div>
      </section>

      {current && <section className="story-section character-chapter" id="featured-character" data-palette={featuredFigure?.palette}>
        <picture className="chapter-scenery" data-portrait={featuredFigure?.useLandscapePortrait} aria-hidden="true">
          {featuredFigure?.useLandscapePortrait && (
            <source media="(min-width: 1024px) and (orientation: landscape)" srcSet={featuredArtwork} />
          )}
          <Image src={heroImage} alt="" fill sizes="100vw" />
        </picture>
        {featuredFigure ? (
          <FeaturedDepth src={basePath + featuredFigure.src} alt={featuredFigure.alt}
            mask={featuredFigure.mask ? basePath + featuredFigure.mask : undefined} />
        ) : (
        <div className="chapter-art-window" data-reveal>
          <Image
            src={featuredArtwork}
            alt={characterArtworkAlt ?? ""}
            fill
            sizes="(max-width: 760px) 88vw, 52vw"
            style={{ objectFit: characterArtwork ? "contain" : "cover" }}
          />
          {!characterArtwork ? <span className="chapter-art-label">{siteCopy.home.futureCharacterArt}</span> : null}
        </div>
        )}
        <div className="chapter-copy" data-reveal>
          {characters.length > 1 && (
            <div className="character-switcher" role="group" aria-label="切换展示角色">
              {characters.map((entry, index) => (
                <button key={entry.characterSlug} type="button" aria-pressed={index === selected}
                  onClick={() => setSelected(index)}>
                  {entry.characterNameZh}
                </button>
              ))}
            </div>
          )}
          <h2 key={characterSlug}>{characterNameZh}</h2>
          <p key={characterNameEn} className="chapter-en">{characterNameEn}</p>
          <p>{characterSummary}</p>
          <Link className="text-link" href={`/characters/${characterSlug}`}>
            {siteCopy.common.openRecord}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>}

      <section className="story-section world-chapter">
        <div className="world-orbit" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="world-copy" data-reveal>
          <p className="section-index">02 / WORLD & ARCHIVE</p>
          <h2>{siteCopy.home.worldTitle}</h2>
          <p>{siteCopy.home.worldIntro}</p>
        </div>
        <nav className="chapter-links" aria-label={siteCopy.home.explore} data-reveal>
          {siteCopy.home.portals.map((portal, index) => (
            <Link key={portal.href} href={portal.href} data-magnetic>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <b>{portal.zh}</b>
              <small>{portal.en}</small>
              <i aria-hidden="true">↗</i>
            </Link>
          ))}
        </nav>
      </section>

      <footer className="home-footer">
        <span>{siteCopy.identity.zh}</span>
        <small>{siteCopy.home.footerState}</small>
        <Link href="#home-title">{siteCopy.home.backToTop} ↑</Link>
      </footer>
    </div>
  );
}
