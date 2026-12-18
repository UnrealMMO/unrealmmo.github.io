import { guides, guideHref } from "./guides";
import { skills, structures } from "./game";
import { wikiBlocks, blockHref, blockImage } from "./wiki-blocks";
import { wikiItems } from "./wiki-items";
import { wikiCosmetics, cosmeticHref } from "./wiki-season";
export const wikiCategories = [
  {
    id: "getting-started",
    name: "Getting Started",
    description:
      "Follow the tutorial from your first repair to the First Bell.",
    image: "/wiki/guides/yard.webp",
  },
  {
    id: "combat",
    name: "Character & Combat",
    description:
      "Spend points, compare gear and learn how to survive a tough fight.",
    image: "/wiki/guides/rack.webp",
  },
  {
    id: "skills",
    name: "Skills & Abilities",
    description: "Choose a skill and see what you’ll unlock at each level.",
    image: "/wiki/items/dual_wield.png",
  },
  {
    id: "blocks",
    name: "Blocks",
    description: "Custom machines, moving platforms and settlement blocks.",
    image: "/wiki/blocks/runic-fabricator.png",
  },
  {
    id: "structures",
    name: "Structures",
    description: "Ore trees, Hearthstones and build guides.",
    image: "/art/diamond-tree-ingame.webp",
  },
  {
    id: "settlements",
    name: "Settlements",
    description: "Claim a home, take requests and grow your settlement.",
    image: "/art/stable-exterior-v1.png",
  },
  {
    id: "items",
    name: "Items & Crafting",
    description: "Recipes, useful items and how to get them.",
    image: "/wiki/items/enchanted_book.png",
  },
  {
    id: "cosmetics",
    name: "Cosmetics",
    description: "Season Zero outfits, pets and collectibles.",
    image: "/wiki/cosmetics/hollow_regent_regalia.webp",
  },
] as const;
export type WikiCategory = (typeof wikiCategories)[number]["id"];
export type WikiEntry = {
  name: string;
  description: string;
  href: string;
  categories: WikiCategory[];
  keywords: string;
  image: string;
};
export const wikiEntries: WikiEntry[] = [
  ...guides.map((g): WikiEntry => ({
    name: g.name,
    description: g.description,
    href: guideHref(g),
    categories: [g.category],
    image: g.image,
    keywords: [g.keywords, ...g.parts.map((p) => p.title + " " + p.text)].join(
      " ",
    ),
  })),
  ...skills.map((s): WikiEntry => ({
    name: s.name,
    description: s.description,
    href: "/skills/" + s.id + "/",
    categories:
      s.id === "magic" || s.id === "dual-wield"
        ? ["skills", "combat"]
        : ["skills"],
    image:
      "/wiki/items/" + (s.id === "dual-wield" ? "dual_wield" : s.id) + ".png",
    keywords: [
      s.tagline,
      ...s.traits.map((t) => t.name + " " + (t.ability?.style ?? "")),
    ].join(" "),
  })),
  {
    name: "Settlement levels",
    description: "Earn Coins and help your settlement reach level 10.",
    image: "/wiki/blocks/notice-board.png",
    href: "/wiki/settlements/#levels",
    categories: ["settlements"],
    keywords:
      "notice board requests inn stable XP coins hourly tier rewards progression",
  },

  ...wikiBlocks.map((block) => ({
    name: block.name,
    description: block.description,
    image: blockImage(block),
    href: blockHref(block.id),
    categories: (block.id === "gathering-stone"
      ? ["blocks", "items"]
      : ["blocks"]) as WikiCategory[],
    keywords: [
      block.keywords,
      block.requirement,
      ...block.steps,
      ...(block.recipe?.cells ?? []),
    ].join(" "),
  })),
  ...structures.map((s) => ({
    name: s.name,
    image: `/wiki/structures/${s.id}.svg`,
    description: s.description,
    href: `/wiki/structures/${s.id}/`,
    categories: (s.kind === "hearthstone"
      ? ["structures", "settlements"]
      : ["structures"]) as WikiCategory[],
    keywords:
      s.kind === "tree"
        ? `farming ore tree ${s.output}`
        : "claim protection territory home hearthstone upgrade permissions",
  })),
  {
    name: "Starting a settlement",
    image: `/wiki/structures/${structures.find((s) => s.kind === "hearthstone")!.id}.svg`,
    description: "Claim territory and register your first building.",
    href: "/wiki/settlements/#getting-started",
    categories: ["settlements"],
    keywords: "claim permissions steward owner territory home",
  },
  {
    name: "Inn",
    image: "/art/inn-exterior-interior-v1.png",
    description: "Build and register an Inn that earns Coins.",
    href: "/wiki/settlements/#inn",
    categories: ["structures", "settlements"],
    keywords: "beds rooms storage registration sign income coins",
  },
  {
    name: "Stable",
    image: "/art/stable-exterior-v1.png",
    description: "Board horses and earn income for your territory.",
    href: "/wiki/settlements/#stable",
    categories: ["structures", "settlements"],
    keywords:
      "horse saddle lead fence hay cauldron registration sign income coins",
  },
  ...wikiItems
    .filter((i) => i.id !== "gathering-stone")
    .map((i) => ({
      name: i.name,
      image: `/wiki/items/${i.icon}.png`,
      description: i.description,
      href: `/wiki/items/${i.id}/`,
      categories: ["items"] as WikiCategory[],
      keywords: [
        i.requirement,
        i.obtain,
        ...i.use,
        ...(i.recipe?.cells.map((c) => c?.name) ?? []),
        ...(i.variants?.map(
          (v) => `${v.name} ${v.benefit} ${v.requirement ?? ""}`,
        ) ?? []),
      ].join(" "),
    })),
  ...wikiCosmetics.map((c) => ({
    name: c.name,
    description: c.type,
    image: c.image,
    href: cosmeticHref(c.id),
    categories: ["cosmetics"] as WikiCategory[],
    keywords: `Season Zero Season 0 Hollow Harvest ${c.description} ${c.group}`,
  })),
];
function normalize(text: string) {
  return text.toLowerCase().replace(/[’'‘]/g, "").replaceAll("-", " ");
}
export function searchWiki(query: string, category: string = "all") {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return wikiEntries.filter(
    (e) =>
      (category === "all" || e.categories.includes(category as WikiCategory)) &&
      words.every((word) =>
        normalize(`${e.name} ${e.description} ${e.keywords}`).includes(word),
      ),
  );
}
