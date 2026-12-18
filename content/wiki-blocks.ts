import { wikiItems } from "./wiki-items";

type BlockGuide = {
  id: string;
  name: string;
  description: string;
  group: "Automation" | "Settlement & decoration";
  image?: string;
  requirement?: string;
  recipe?: { output: string; cells: string[] };
  steps: string[];
  keywords?: string;
  related?: { href: string; label: string }[];
};

const gatheringStone = wikiItems.find((item) => item.id === "gathering-stone")!;
const machines = "Automation";
const settlement = "Settlement & decoration";

export const wikiBlocks: BlockGuide[] = [
  {
    id: gatheringStone.id,
    name: gatheringStone.name,
    description: gatheringStone.description,
    image: "/wiki/items/gathering_stone.png",
    group: machines,
    requirement: gatheringStone.requirement,
    recipe: {
      output: gatheringStone.recipe!.output,
      cells: gatheringStone.recipe!.cells.map((cell) => cell!.name),
    },
    steps: [
      "Place it on the same level as the drops you want to collect. It draws loose items from a circle with an eight-block radius. Keep the path clear of walls.",
      "Right-click to open the menu. Choose the up or down arrow to set the output direction. Down is selected by default. Click the central stone icon to pause or resume collection and output.",
      "Put a container in the selected direction or leave a clear exit and let the stone eject the items. You can also feed the ejected items onto a Runic Causeway. The middle row shows the nine-slot buffer. Items wait there if the output is blocked or full.",
      "The stone works in loaded chunks. In a claim, changing settings requires build and storage access. Drops subject to player-only pickup restrictions and bound Hearthstone Cores stay where they are.",
    ],
    keywords: "vacuum drops collector dropper storage airflow",
    related: [
      { href: "/wiki/blocks/runic-causeway/", label: "Runic Causeway" },
      {
        href: "/wiki/items/gathering-stone/",
        label: "Gathering Stone recipe details",
      },
    ],
  },
  {
    id: "runic-causeway",
    name: "Runic Causeway",
    description:
      "Carries dropped items along directed tiles, around corners and between levels.",
    group: machines,
    requirement: "Construction level 30 to craft",
    recipe: {
      output: "8 Runic Causeways",
      cells: [
        "Stone Slab",
        "Amethyst Shard",
        "Stone Slab",
        "Iron Ingot",
        "Redstone Dust",
        "Iron Ingot",
        "Stone Slab",
        "Amethyst Shard",
        "Stone Slab",
      ],
    },
    steps: [
      "Place consecutive tiles and follow the animated flow. Sneak-right-click a tile with an empty hand to reverse its direction. Use adjacent tiles one block higher or lower to form a slope.",
      "Drop an item onto the first tile or guide the output of a Gathering Stone onto it. At a junction, aim outgoing branches away from the junction. Stacks split across valid outgoing paths.",
      "Point the final tile directly at a hopper for storage, or at the side of an active Gathering Stone with room to accept drops. An open end sends items off the last tile. A full receiver or obstructed exit holds items on the path. Keep the network loaded while it runs.",
    ],
    keywords: "conveyor rail belt transport junction slope hopper",
    related: [
      { href: "/wiki/blocks/gathering-stone/", label: "Gathering Stone" },
      { href: "/wiki/blocks/runic-sorter/", label: "Runic Sorter" },
      { href: "/wiki/blocks/runic-fabricator/", label: "Runic Fabricator" },
    ],
  },
  {
    id: "runic-sorter",
    name: "Runic Sorter",
    description:
      "Routes incoming items to three outputs using filters or an even split.",
    group: machines,
    requirement: "Construction level 35 to craft",
    recipe: {
      output: "1 Runic Sorter",
      cells: [
        "Stone Bricks",
        "Amethyst Shard",
        "Stone Bricks",
        "Copper Ingot",
        "Hopper",
        "Copper Ingot",
        "Stone Bricks",
        "Redstone Dust",
        "Stone Bricks",
      ],
    },
    steps: [
      "Place it with the silver circular intake facing you. Connect a Causeway pointing into that face at the same height. Facing the intake, amber is left, violet is rear, and teal is right. Connect outputs to adjacent hoppers or outgoing Causeways.",
      "Right-click with an empty hand to open the menu. Click a filter slot while holding an item on your cursor to copy a sample. Right-click to clear it. Use the colored buttons to match by material or by exact item data. Sneak-right-click with an empty hand to rotate the block.",
      "Choose an unmatched-item fallback with the pearl or eye control. The rear output starts as the fallback. Click the comparator to switch between filtered routing and an even three-way split.",
      "Keep the space above the sorter and the receiving paths clear. Assigned items wait when their output fills up. Redstone power pauses sorting.",
    ],
    keywords: "filter sorter splitter hopper item matching redstone",
    related: [
      { href: "/wiki/blocks/runic-causeway/", label: "Runic Causeway" },
    ],
  },
  {
    id: "runic-fabricator",
    name: "Runic Fabricator",
    description:
      "Repeats a saved vanilla crafting recipe using ingredients you load by hand or Causeway.",
    group: machines,
    requirement: "Construction level 40 to craft",
    recipe: {
      output: "1 Runic Fabricator",
      cells: [
        "Stone Bricks",
        "Amethyst Shard",
        "Stone Bricks",
        "Copper Ingot",
        "Crafting Table",
        "Copper Ingot",
        "Stone Bricks",
        "Redstone Dust",
        "Stone Bricks",
      ],
    },
    steps: [
      "Place it with the silver-blue intake facing you. For automation, run a Causeway into that face and another away from the violet square on the back. Both go at the machine’s height. You can also use it by hand without Causeways.",
      "Right-click with an empty hand to open the menu. As the owner, copy samples into the nine-slot pattern grid with items on your cursor. Right-click to clear a slot. The gold MAKES slot previews the result. Use ordinary ingredients in a shaped or shapeless vanilla recipe.",
      "Put real ingredients in the cyan In row or feed them into the intake. Collect finished items and recipe remainders, such as empty buckets, from the purple Out row or the outgoing Causeway.",
      "Use the comparator to choose Continuous or Pulse mode. Continuous crafts once per second when supplies and output space are available, and redstone pauses it. Pulse queues one craft when the signal turns on. Sneak-right-click with an empty hand to rotate when no output item is in flight.",
    ],
    keywords: "automatic crafting recipe redstone pulse crafter",
    related: [
      { href: "/wiki/blocks/runic-causeway/", label: "Runic Causeway" },
    ],
  },
  {
    id: "structural-frame",
    name: "Structural Frame",
    description:
      "A solid building frame that moves with face-connected frames when driven by a Frame Motor.",
    group: machines,
    recipe: {
      output: "8 Structural Frames",
      cells: [
        "Iron Ingot",
        "Iron Ingot",
        "Iron Ingot",
        "Iron Ingot",
        "Glass",
        "Iron Ingot",
        "Iron Ingot",
        "Iron Ingot",
        "Iron Ingot",
      ],
    },
    steps: [
      "Place frames like ordinary blocks. Join their faces to make one platform. Frames touching only at an edge or corner move separately.",
      "Right-click an empty frame with a decorative block to disguise it. Look for the corner marks. You can build against the disguised frame as usual. The decoration travels with it. Sneak-right-click with an empty hand to recover the decoration.",
      "Attach a Frame Motor and leave the travel path clear. In Survival, breaking a frame returns both the frame and its stored decoration.",
    ],
    keywords: "moving platform elevator lift disguise bronze",
    related: [{ href: "/wiki/blocks/frame-motor/", label: "Frame Motor" }],
  },
  {
    id: "frame-motor",
    name: "Frame Motor",
    description:
      "Slides a connected platform of Structural Frames one block at a time while powered.",
    group: machines,
    recipe: {
      output: "1 Frame Motor",
      cells: [
        "Iron Ingot",
        "Redstone Dust",
        "Iron Ingot",
        "Piston",
        "Structural Frame",
        "Piston",
        "Iron Ingot",
        "Redstone Dust",
        "Iron Ingot",
      ],
    },
    steps: [
      "Place the motor on its own or next to a frame. It only moves frames touching its contact face. The arrow shows the direction of travel along that face. Put the motor on a side face for vertical travel or against the top or bottom for horizontal travel.",
      "Use an empty hand to turn the arrow clockwise. Attach a lever or supply redstone power to move the frames one block per second while they remain in contact with the motor.",
      "Clear the path for the frames and their riders. Ordinary blocks, fluids and protected destinations stop movement. Keep the platform within 128 frames and a 64-block span on each axis.",
    ],
    keywords: "piston motor moving platform elevator lift redstone",
    related: [
      { href: "/wiki/blocks/structural-frame/", label: "Structural Frame" },
    ],
  },
  {
    id: "notice-board",
    name: "Notice Board",
    description:
      "A settlement board where residents track shared requests, deliver supplies and earn rewards.",
    group: settlement,
    requirement: "A Hearthstone settlement with room for the board",
    recipe: {
      output: "1 Notice Board kit",
      cells: [
        "Oak Slab",
        "Paper",
        "Oak Slab",
        "Oak Planks",
        "Compass",
        "Oak Planks",
        "Oak Fence",
        "Copper Ingot",
        "Oak Fence",
      ],
    },
    steps: [
      "Place the kit inside a settlement you own or manage. Leave room for a freestanding board four blocks wide and three blocks high.",
      "Right-click the board as a resident to see supply, expedition and hunt requests. Opening it selects that settlement for tracking. To deliver supplies, open the supply request at the physical board and click matching items in your inventory.",
      "For expeditions, gather the listed resources in the requested biome. For hunts, defeat the listed hostile mobs. Residents share progress and earn Coins and skill XP based on their contributions.",
      "Use the Settlement button in your Hearthstone menu to check progress remotely. The territory owner can break the board to recover the kit. Replacing it keeps the settlement’s request progress.",
    ],
    keywords:
      "town quest requests supplies expedition hunts resident settlement levels",
    related: [{ href: "/wiki/settlements/", label: "Settlements" }],
  },
  {
    id: "display-pedestal",
    name: "Item Display Pedestal",
    description:
      "Shows a rotating copy of an item’s appearance above a blackstone-and-gold pedestal.",
    group: settlement,
    requirement: "Place using /itemdisplay inside your own territory",
    steps: [
      "Look at a solid block within five blocks and run /itemdisplay.",
      "Pick up an inventory item with your cursor and click the center slot to display its appearance. The original stays with you.",
      "Look at the support block and reopen /itemdisplay to change the displayed item or remove it using the barrier button. Breaking the support also removes the display.",
    ],
    keywords: "decoration showcase itemdisplay rotating pedestal",
    related: [{ href: "/wiki/settlements/", label: "Settlements" }],
  },
];

export const blockHref = (id: string) => `/wiki/blocks/${id}/`;
export const blockImage = (block: BlockGuide) =>
  block.image ?? `/wiki/blocks/${block.id}.png`;
