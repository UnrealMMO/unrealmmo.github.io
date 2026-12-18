import type { MetadataRoute } from "next";
import { guides, guideHref } from "@/content/guides";
import { skills, structures } from "@/content/game";
import { wikiBlocks, blockHref } from "@/content/wiki-blocks";
import { wikiItems } from "@/content/wiki-items";
import { wikiCosmetics, cosmeticHref } from "@/content/wiki-season";
import { site } from "@/config/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "skills/",
    "season-pass/",
    "wiki/",
    "wiki/getting-started/",
    "wiki/combat/",
    ...guides.map((g) => guideHref(g).slice(1)),
    "wiki/blocks/",
    ...wikiBlocks.map((block) => blockHref(block.id).slice(1)),
    "wiki/structures/",
    "wiki/settlements/",
    "wiki/items/",
    "wiki/cosmetics/",
    "wiki/cosmetics/season-zero/",
    ...wikiCosmetics.map((c) => cosmeticHref(c.id).slice(1)),
    "about/",
    "privacy-policy/",
    ...skills.map((s) => `skills/${s.id}/`),
    ...wikiItems.map((i) => `wiki/items/${i.id}/`),
    ...structures.map((s) => `wiki/structures/${s.id}/`),
  ].map((p) => ({ url: `${site.url}/${p}` }));
}
