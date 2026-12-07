import { HomeExperience } from "@/components/home-experience";
import { SiteHeader } from "@/components/site-header";
import { getPublishedCharacters } from "@/content/characters/registry";

export default function Home() {
  const characters = getPublishedCharacters()
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .map(({ character }) => ({
      characterSlug: character.slug,
      characterNameZh: character.displayName.zh,
      characterNameEn: character.displayName.en,
      characterSummary: character.summary.zh,
      featuredFigure: character.media.featuredFigure,
      characterArtwork: character.media.portrait,
      characterArtworkAlt: character.media.portraitAlt,
    }));

  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <SiteHeader />
      <HomeExperience characters={characters} />
    </main>
  );
}
