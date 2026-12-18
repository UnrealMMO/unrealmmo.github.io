import type { WikiItemIconName } from "./wiki-icons";
export type Ingredient = {
  name: string;
  icon: WikiItemIconName;
  href?: string;
};
export type WikiItem = {
  id: string;
  name: string;
  description: string;
  icon: WikiItemIconName;
  requirement?: string;
  requirementHref?: string;
  recipe?: {
    shapeless?: boolean;
    cells: (Ingredient | null)[];
    output: string;
    notes?: string[];
  };
  use: string[];
  obtain?: string;
  variants?: {
    icon?: WikiItemIconName;
    name: string;
    benefit: string;
    requirement?: string;
  }[];
  related: { href: string; label: string }[];
};
const rune: Ingredient = {
  name: "Magic Rune",
  icon: "magic_rune",
  href: "/wiki/items/magic-rune/",
};
const rod: Ingredient = {
  name: "Staff Rod",
  icon: "stick",
  href: "/wiki/items/staff-rods/",
};
const magic = { href: "/skills/magic/", label: "Magic spells & unlocks" };
function staffRecipe(bucket: string, core: string): (Ingredient | null)[] {
  return [
    {
      name: bucket,
      icon: bucket === "Water Bucket" ? "water_bucket" : "lava_bucket",
    },
    { name: core, icon: core === "Blaze Rod" ? "blaze_rod" : "amethyst_shard" },
    {
      name: bucket,
      icon: bucket === "Water Bucket" ? "water_bucket" : "lava_bucket",
    },
    rune,
    rod,
    rune,
    rune,
    rod,
    rune,
  ];
}
const rods = { href: "/wiki/items/staff-rods/", label: "Make Staff Rods" };
const upgrades = {
  href: "/wiki/items/staff-upgrades/",
  label: "Upgrade your staff",
};
const bell = {
  href: "/wiki/getting-started/first-bell/",
  label: "The First Bell",
};
const ingredient = (name: string, icon: WikiItemIconName): Ingredient => ({
  name,
  icon,
});
const grid = (...cells: (Ingredient | null)[]) => [
  ...cells,
  ...Array<null>(9 - cells.length).fill(null),
];
const shard = ingredient("Amethyst Shard", "amethyst_shard");
const nugget = ingredient("Iron Nugget", "iron_nugget");
const log = ingredient("Oak Log", "oak_log");
const fruit = ingredient("Popped Chorus Fruit", "popped_chorus_fruit");
const qualities = [
  {
    name: "Arcane Dust",
    icon: "glowstone_dust",
    from: "Common",
    to: "Uncommon",
    color: "green",
    count: 4,
    cells: grid(shard, ingredient("Redstone Dust", "redstone")),
  },
  {
    name: "Refined Aether",
    icon: "lapis_lazuli",
    from: "Uncommon",
    to: "Rare",
    color: "blue",
    count: 8,
    cells: grid(
      ingredient("Lapis Lazuli", "lapis_lazuli"),
      ingredient("Gold Ingot", "gold_ingot"),
      ingredient("Glowstone Dust", "glowstone_dust"),
    ),
  },
  {
    name: "Astral Crystal",
    icon: "amethyst_shard",
    from: "Rare",
    to: "Epic",
    color: "purple",
    count: 12,
    cells: grid(
      ingredient("Diamond", "diamond"),
      shard,
      ingredient("Ender Pearl", "ender_pearl"),
    ),
  },
  {
    name: "Prismatic Essence",
    icon: "prismarine_crystals",
    from: "Epic",
    to: "Legendary",
    color: "gold",
    count: 16,
    cells: grid(
      ingredient("Prismarine Crystals", "prismarine_crystals"),
      ingredient("Dragon’s Breath", "dragon_breath"),
      ingredient("Ghast Tear", "ghast_tear"),
    ),
  },
] as const;
const woodDamage = {
  Oak: 512,
  Bamboo: 520,
  Birch: 544,
  Poplar: 560,
  Spruce: 576,
  Jungle: 592,
  Acacia: 608,
  Mangrove: 624,
  "Dark Oak": 640,
  "Pale Oak": 656,
  Cherry: 672,
  Crimson: 704,
  Warped: 736,
  Choruswood: 768,
};
const materialId = (name: string) => name.toLowerCase().replaceAll(" ", "-");
export const wikiItems: WikiItem[] = [
  {
    id: "hearthstone-core",
    name: "Hearthstone Core",
    description:
      "Open your character, skills, tutorial and daily supplies from one place.",
    icon: "hearthstone_core",
    obtain:
      "Look in your inventory when you join. You can also type /hearthstone to open the menu.",
    use: [
      "Choose Character Sheet to spend points or Skills to check unlocks. Choose Wardrobe to dress up.",
      "Look for the wooden pickaxe to collect starter tools and food once every 24 hours. Go to Tutorial lets you practice again.",
    ],
    related: [
      { href: "/wiki/getting-started/first-steps/", label: "Your first day" },
      { href: "/wiki/combat/character-sheet/", label: "Character Sheet" },
    ],
  },
  {
    id: "iron-dagger",
    name: "Iron Dagger",
    icon: "iron_dagger",
    description:
      "Pair it with another dagger, sword or axe to start Dual Wield.",
    recipe: {
      cells: grid(
        null,
        ingredient("Iron Ingot", "iron_ingot"),
        null,
        nugget,
        nugget,
        nugget,
        null,
        ingredient("Stick", "stick"),
      ),
      output: "1 Iron Dagger",
    },
    use: [
      "Select the dagger and press F to move it to your offhand. Select your second weapon and wait for each attack to recharge before swinging.",
    ],
    related: [{ href: "/skills/dual-wield/", label: "Dual Wield abilities" }],
  },
  {
    id: "staff-rods",
    name: "Staff Rods",
    icon: "stick",
    description: "Choose the wood for a Fire Staff or Water Staff.",
    recipe: {
      cells: grid(log, null, null, log),
      output: "2 matching Staff Rods",
      notes: [
        "Oak is an easy start. Stack two identical logs vertically. Stripped logs, bamboo blocks, Nether stems and Choruswood also work.",
      ],
    },
    use: [
      "Use both rods in the same staff. The table shows Spell Damage on a new Common staff. Choose the wood you like before spending upgrade materials.",
      "Heartwood has no Survival source yet.",
    ],
    variants: Object.entries(woodDamage).map(([name, n]) => ({
      name,
      benefit: n + " Spell Damage",
    })),
    related: [
      { href: "/wiki/items/choruswood/", label: "Make Choruswood" },
      { href: "/wiki/items/fire-staff/", label: "Fire Staff" },
      { href: "/wiki/items/water-staff/", label: "Water Staff" },
      upgrades,
    ],
  },
  {
    id: "choruswood",
    name: "Choruswood",
    icon: "popped_chorus_fruit",
    description: "Bring a little of the End home for a powerful staff.",
    recipe: {
      cells: grid(fruit, ingredient("Chorus Flower", "chorus_flower"), fruit),
      output: "2 Choruswood",
    },
    use: [
      "Smelt chorus fruit to make popped chorus fruit. Save a flower for the middle of the recipe.",
      "Stack the two pieces of Choruswood vertically to make two matching Staff Rods.",
    ],
    related: [rods],
  },
  {
    id: "staff-upgrades",
    name: "Staff upgrades",
    icon: "fire_staff",
    description: "Take a Common staff to Legendary at an anvil.",
    obtain:
      "Craft a staff with matching rods. It starts at Common, with a gray name.",
    variants: qualities.map((q) => ({
      name: q.to + " · " + q.color,
      benefit: "Higher Spell Damage",
      requirement: q.count + " × " + q.name,
    })),
    use: [
      "Place your staff on the left and the material for the next quality on the right. For your first upgrade, bring four Arcane Dust.",
      "Check the Spell Damage on the result. Take your staff and repeat one step at a time. You keep the wood and spend no experience levels.",
    ],
    related: [
      ...qualities.map((q) => ({
        href: "/wiki/items/" + materialId(q.name) + "/",
        label: q.name,
      })),
      rods,
    ],
  },
  ...qualities.map((q): WikiItem => ({
    id: materialId(q.name),
    name: q.name,
    icon: q.icon,
    description: "Take your " + q.from + " staff to " + q.to + ".",
    recipe: { cells: q.cells, output: "1 " + q.name },
    use: [
      "Put your " +
        q.from +
        " staff in the left slot of an anvil. Add " +
        q.count +
        " × " +
        q.name +
        " on the right and take your " +
        q.to +
        " staff.",
    ],
    related: [upgrades],
  })),
  {
    id: "apprentice-weapons",
    name: "Apprentice’s weapons",
    icon: "apprentice_sword",
    description: "Pick a keepsake from your first win against the Bellkeeper.",
    obtain:
      "Win The First Bell. Choose a floating weapon beside the Dawn Gate, or use First Bell Reward in the Hearthstone Core later.",
    variants: [
      {
        icon: "apprentice_sword",
        name: "Sword",
        benefit: "Stay close and circle between swings.",
      },
      {
        icon: "apprentice_axe",
        name: "Axe",
        benefit: "Land a fully charged hit, then step back.",
      },
      {
        icon: "water_staff",
        name: "Water Staff",
        benefit: "Slow approaching enemies with Water Bolt.",
      },
      {
        icon: "fire_staff",
        name: "Fire Staff",
        benefit: "Set enemies alight with Ember Bolt.",
      },
    ],
    use: [
      "Choose the sword or axe if you enjoyed fighting up close. To try Dual Wield, make an Iron Dagger for your other hand.",
      "Choose the Fire Staff to set enemies ablaze or the Water Staff to slow them down. Keep Magic Runes handy for either staff. You get one choice, even if you replay the fight.",
    ],
    related: [
      bell,
      magic,
      { href: "/wiki/items/iron-dagger/", label: "Iron Dagger" },
    ],
  },
  {
    id: "dawnbronze-ingot",
    name: "Dawnbronze Ingot",
    icon: "dawnbronze_ingot",
    description: "A keepsake that rings with the sound of the First Bell.",
    obtain:
      "Defeat the Bellkeeper for the first time. Leave a space in your inventory for the ingot.",
    use: ["Hold the ingot and use it to hear the bell again."],
    related: [bell],
  },
  {
    id: "treasure-chests",
    name: "Treasure Chests",
    icon: "treasure",
    description: "Recognize a treasure chest and know when to open it.",
    obtain:
      "Look for the gold trim and green jewel on the clasp. Open the chest in Survival or Adventure.",
    use: [
      "Treasure goes straight into your inventory. If the lid stays shut because your bags are full, free some slots and try again.",
      "A personal chest opens separately for each player who earned it. Some prizes are shared between the group, so you may get different things. Opening first won’t improve your chances there.",
      "Other chests belong to the first person to open them. Once the lid stays up, that chest is spent. Sometimes a chest holds no prize.",
    ],
    related: [bell],
  },
  {
    id: "wizard-vestments",
    name: "Wizard’s Vestments",
    icon: "wizard_robe",
    description: "A four-piece set that strengthens magic.",
    obtain: "These robes can’t be crafted or found in Survival.",
    variants: [
      { name: "Two pieces", benefit: "Better spell critical chance" },
      { name: "Three pieces", benefit: "Faster Mana recovery" },
      { name: "Four pieces", benefit: "More Spell Penetration" },
    ],
    use: [
      "Each bonus stays active as you add more pieces. Open Equipment on your Character Sheet to see which bonuses you have.",
    ],
    related: [
      { href: "/wiki/combat/equipment/", label: "Equipment and set bonuses" },
    ],
  },

  {
    id: "gathering-stone",
    name: "Gathering Stone",
    icon: "gathering_stone",
    description:
      "Gather nearby drops and send them to a chest, barrel or Causeway.",
    requirement: "Construction level 25 to craft",
    requirementHref: "/skills/construction/",
    recipe: {
      cells: [
        { name: "Stone Bricks", icon: "stone_bricks" },
        { name: "Amethyst Shard", icon: "amethyst_shard" },
        { name: "Stone Bricks", icon: "stone_bricks" },
        { name: "Iron Ingot", icon: "iron_ingot" },
        { name: "Hopper", icon: "hopper" },
        { name: "Iron Ingot", icon: "iron_ingot" },
        { name: "Stone Bricks", icon: "stone_bricks" },
        { name: "Redstone Dust", icon: "redstone" },
        { name: "Stone Bricks", icon: "stone_bricks" },
      ],
      output: "1 Gathering Stone",
      notes: [
        "Use 4 stone bricks, 2 iron ingots, 1 amethyst shard, 1 hopper and 1 redstone dust.",
        "At Construction level 25, use a crafting table to make your own stone. You can use one from the tutorial right away.",
      ],
    },
    use: [
      "Set the stone on the same floor as the drops, within eight blocks. Walls block the pull. Put a chest below the stone for a quick collection point.",
      "Open the menu. The arrows send items up or down. Select the middle stone to pause or resume. Glowing runes mean it’s running.",
      "The middle row holds up to nine stacks. If it fills up, empty the chest or check the exit. Without a container, items can drop onto a Causeway, even through one solid block. A liquid or two solid blocks stop them.",
      "Sneak while placing a block against the stone. In a claim, you need build and storage access to change the settings. The stone stays inside its claim and leaves bound Hearthstone Cores and protected drops alone.",
    ],
    related: [
      {
        href: "/wiki/blocks/gathering-stone/",
        label: "Gathering Stone block guide",
      },
      { href: "/skills/construction/", label: "Construction unlocks" },
      { href: "/wiki/settlements/", label: "Territory and settlement guide" },
    ],
  },
  {
    id: "supply-packs",
    name: "Supply Packs",
    icon: "chest",
    description:
      "Food, building materials and crafting supplies from the regular pass.",
    obtain: "Earn these packs as you progress through Season Zero.",
    use: ["Each award contains the materials listed below."],
    related: [
      { href: "/wiki/cosmetics/season-zero/", label: "Season Zero collection" },
    ],
  },
  {
    id: "water-staff",
    name: "Water Staff",
    icon: "water_staff",
    description: "Cast water spells, from Water Bolt to Healing Spring.",
    requirement: "Magic Staff level 1 · Water Bolt",
    recipe: {
      cells: staffRecipe("Water Bucket", "Amethyst Shard"),
      output: "1 Water Staff",
      notes: [
        "Use 2 water buckets, 1 amethyst shard, 4 Magic Runes and 2 matching Staff Rods.",
        "Both empty buckets are returned.",
      ],
    },
    use: [
      "L-Click or R-Click to fire Water Bolt. Each bolt uses one Magic Rune and no Mana.",
      "Keep training Magic Staff for waves, healing and Whirlpool.",
    ],
    related: [
      magic,
      rods,
      upgrades,
      { href: "/wiki/items/magic-rune/", label: "Craft Magic Runes" },
    ],
  },
  {
    id: "fire-staff",
    name: "Fire Staff",
    icon: "fire_staff",
    description: "Wield Ember Bolt, then unlock stronger fire spells.",
    requirement: "Magic Staff level 1 · Ember Bolt",
    recipe: {
      cells: staffRecipe("Lava Bucket", "Blaze Rod"),
      output: "1 Fire Staff",
      notes: [
        "Use 2 lava buckets, 1 plain blaze rod, 4 Magic Runes and 2 matching Staff Rods.",
        "Both empty buckets are returned. Craft it yourself at a crafting table; automated Crafters cannot make Fire Staffs.",
      ],
    },
    use: [
      "L-Click or R-Click to fire Ember Bolt. Each bolt uses one Magic Rune and no Mana.",
      "Keep training Magic Staff to unlock Flame Dash, Firestorm and Black Hole.",
    ],
    related: [
      magic,
      rods,
      upgrades,
      { href: "/wiki/items/magic-rune/", label: "Craft Magic Runes" },
    ],
  },
  {
    id: "magic-rune",
    name: "Magic Rune",
    icon: "magic_rune",
    description: "Fuel for staff spells and magical abilities.",
    recipe: {
      shapeless: true,
      cells: [
        { name: "Flint", icon: "flint" },
        { name: "Lapis Lazuli", icon: "lapis_lazuli" },
        null,
        null,
        null,
        null,
        null,
        null,
        null,
      ],
      output: "8 Magic Runes",
      notes: [
        "Combine 1 plain flint and 1 lapis lazuli in any arrangement.",
        "Use crafted Magic Runes in staff recipes. Ordinary flint will not work in their place.",
      ],
    },
    use: [
      "Keep runes in your inventory when casting. Each staff cast consumes one rune.",
    ],
    related: [
      { href: "/wiki/items/water-staff/", label: "Water Staff" },
      { href: "/wiki/items/fire-staff/", label: "Fire Staff" },
      magic,
    ],
  },
  {
    id: "coin-pouches",
    name: "Coin Pouches",
    icon: "gold_nugget",
    description:
      "A little extra spending money. Right-click to collect the Coins.",
    obtain:
      "Earn pouches through the regular Season Pass or find them in Gift Boxes.",
    variants: [
      { name: "Small Coin Pouch", benefit: "20 Coins" },
      { name: "Medium Coin Pouch", benefit: "60 Coins" },
      { name: "Large Coin Pouch", benefit: "150 Coins" },
      { name: "Grand Coin Pouch", benefit: "250 Coins" },
    ],
    use: ["Right-click a pouch to add its Coins to your balance."],
    related: [
      { href: "/wiki/items/gift-box/", label: "Gift Box" },
      { href: "/season-pass/", label: "Season Pass rewards" },
    ],
  },
  {
    id: "exp-scrolls",
    name: "XP Scrolls",
    icon: "enchanted_book",
    description: "Choose a skill and give it a boost.",
    obtain:
      "Earn scrolls through the regular Season Pass or find them in Gift Boxes. New players also receive XP Scroll I in their starter kit.",
    variants: [
      {
        name: "XP Scroll I",
        benefit: "5,000 skill XP",
      },
      {
        name: "XP Scroll II",
        benefit: "15,000 skill XP",
      },
      {
        name: "XP Scroll III",
        benefit: "30,000 skill XP",
      },
    ],
    use: [
      "Right-click, then choose an eligible UnrealMMO skill.",
      "No minimum skill level is required. The chosen skill must have room for all the XP before level 99. Scroll XP is a fixed amount; boosts do not multiply it.",
    ],
    related: [
      { href: "/skills/", label: "Skill unlocks" },
      { href: "/season-pass/", label: "Season Pass rewards" },
    ],
  },
  {
    id: "repair-notes",
    name: "Repair Notes",
    icon: "paper",
    description: "Restore a damaged tool, weapon or piece of armor.",
    obtain:
      "Find repair notes in Gift Boxes. Full Repair Notes are also available on the regular Season Pass.",
    variants: [
      {
        name: "Half Repair Note",
        benefit: "Restores up to half the item’s maximum durability",
      },
      { name: "Full Repair Note", benefit: "Fully repairs the item" },
    ],
    use: [
      "Right-click the note and choose a damaged item from the menu.",
      "If you have no eligible items, keep the note for later.",
    ],
    related: [
      { href: "/wiki/items/gift-box/", label: "Gift Box" },
      { href: "/season-pass/", label: "Season Pass rewards" },
    ],
  },
  {
    id: "gift-box",
    name: "Gift Box",
    icon: "chest",
    description: "Open a surprise reward, with rare collectibles to discover.",
    obtain:
      "Gift Boxes are awarded for accepted votes from connected server lists.",
    use: [
      "Right-click to open a box and receive one reward.",
      "Possible rewards include Coin Pouches, XP Scrolls, Repair Notes, and rare title or name-color tokens.",
    ],
    related: [
      { href: "/wiki/items/coin-pouches/", label: "Coin Pouches" },
      { href: "/wiki/items/exp-scrolls/", label: "XP Scrolls" },
      { href: "/wiki/items/repair-notes/", label: "Repair Notes" },
    ],
  },
];
