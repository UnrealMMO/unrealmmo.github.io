import { test } from "node:test";
import assert from "node:assert/strict";
import { searchWiki, wikiEntries } from "../content/wiki";
import { wikiItems } from "../content/wiki-items";

test("wiki search finds gameplay terms across categories", () => {
  assert.ok(searchWiki(" claim ").some((e) => e.href.includes("hearthstone")));
  assert.ok(
    searchWiki("LAVA bucket", "items").some((e) => e.name === "Fire Staff"),
  );
  assert.ok(
    searchWiki("horse", "settlements").some((e) => e.name === "Stable"),
  );
  assert.ok(searchWiki("inn", "structures").some((e) => e.name === "Inn"));
  assert.equal(searchWiki("fire staff", "settlements").length, 0);
  assert.equal(searchWiki("nothing-matches-this").length, 0);
  assert.equal(searchWiki("   ").length, wikiEntries.length);
  assert.equal(
    new Set(wikiEntries.map((e) => e.href)).size,
    wikiEntries.length,
  );
});

test("recipe grids preserve the agreed staff ingredients and unlock", () => {
  for (const [id, bucket, core] of [
    ["water-staff", "Water Bucket", "Amethyst Shard"],
    ["fire-staff", "Lava Bucket", "Blaze Rod"],
  ]) {
    const item = wikiItems.find((i) => i.id === id)!;
    assert.deepEqual(
      item.recipe!.cells.map((c) => c?.name),
      [
        bucket,
        core,
        bucket,
        "Magic Rune",
        "Staff Rod",
        "Magic Rune",
        "Magic Rune",
        "Staff Rod",
        "Magic Rune",
      ],
    );
    assert.ok(item.recipe!.notes!.some((n) => n.includes("empty buckets")));
  }
  assert.equal(
    wikiItems.find((i) => i.id === "fire-staff")!.requirement,
    "Magic Staff level 1 · Ember Bolt",
  );
  assert.equal(
    wikiItems.find((i) => i.id === "magic-rune")!.recipe!.output,
    "8 Magic Runes",
  );
});

test("every Season Zero reward has a Wiki destination and every guide has a preview", async () => {
  const { existsSync } = await import("node:fs");
  const { default: season } = await import("../content/season-0.json");
  const { seasonRewardGuides, wikiCosmetics, seasonUnlocks } =
    await import("../content/wiki-season");
  for (const id of Object.keys(season.rewards)) {
    assert.ok(seasonRewardGuides[id], `Missing reward guide: ${id}`);
    assert.ok(
      wikiEntries.some(
        (entry) => entry.href === seasonRewardGuides[id].split("#")[0],
      ),
      id,
    );
  }
  for (const entry of wikiEntries)
    assert.ok(existsSync(`public${entry.image}`), entry.image);
  for (const c of wikiCosmetics) {
    assert.equal(seasonUnlocks(c.rewardId).length, 1, c.id);
    if (c.model) assert.ok(existsSync(`public${c.model}`), c.model);
  }
  const helmet = wikiCosmetics.find((c) => c.id === "dread-lantern")!;
  assert.deepEqual(seasonUnlocks(helmet.rewardId), [
    { tier: 40, track: "Premium", count: 1, xp: 100000 },
  ]);
  assert.ok(
    searchWiki("season zero", "cosmetics").some(
      (c) => c.name === "Dread Lantern",
    ),
  );
});

test("the field guide leads from player questions to the matching guides", () => {
  for (const [term, category, destination] of [
    ["bellkeeper", "getting-started", "/wiki/getting-started/first-bell/"],
    ["respec", "combat", "/wiki/combat/character-sheet/"],
    ["black hole", "skills", "/skills/magic/"],
    ["Viper's Kiss", "skills", "/skills/dual-wield/"],
    ["iron pickaxe", "blocks", "/wiki/builds/pickaxe-factory/"],
    ["treasure chest", "items", "/wiki/items/treasure-chests/"],
    ["notice board", "settlements", "/wiki/settlements/#levels"],
    ["anvil", "items", "/wiki/items/staff-upgrades/"],
  ])
    assert.ok(
      searchWiki(term, category).some((e) => e.href === destination),
      term,
    );
});

test("guide screenshots, ability icons, recipe slots and ingredient links resolve", async () => {
  const { existsSync } = await import("node:fs");
  const { guides } = await import("../content/guides");
  const { skills } = await import("../content/game");
  assert.equal(guides.filter((g) => g.category === "blocks").length, 7);
  for (const guide of guides)
    for (const part of guide.parts)
      if (part.photo) {
        assert.ok(part.photo[1].length > 0);
        assert.ok(
          existsSync("public/wiki/guides/" + part.photo[0] + ".webp"),
          part.title,
        );
      }
  const abilities = skills.flatMap((s) => s.traits).filter((t) => t.ability);
  assert.equal(abilities.length, 17);
  for (const { ability, name, level } of abilities) {
    assert.ok(
      existsSync("public/wiki/abilities/" + ability!.icon + ".png"),
      name,
    );
    if (name.endsWith(" Bolt")) {
      assert.equal(level, 1);
      assert.equal(ability!.cost, 0);
    }
  }
  for (const item of wikiItems) {
    if (!item.recipe) continue;
    assert.equal(item.recipe.cells.length, 9, item.name);
    for (const c of item.recipe.cells)
      if (c) {
        assert.ok(existsSync("public/wiki/items/" + c.icon + ".png"), c.name);
        if (c.href)
          assert.ok(
            wikiEntries.some((e) => e.href === c.href),
            c.href,
          );
      }
  }
});
