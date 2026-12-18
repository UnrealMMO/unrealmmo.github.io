export type Guide = {
  id: string;
  name: string;
  category: "getting-started" | "combat" | "blocks";
  description: string;
  image: string;
  keywords?: string;
  parts: {
    title: string;
    text: string;
    steps?: string[];
    photo?: [string, string];
    spoiler?: boolean;
  }[];
  related: [string, string][];
};
const shot = (name: string) => "/wiki/guides/" + name + ".webp";
const icon = (name: string) => "/wiki/items/" + name + ".png";
export const guideHref = (g: Guide) =>
  "/wiki/" +
  (g.category === "blocks" ? "builds" : g.category) +
  "/" +
  g.id +
  "/";
const start = "/wiki/getting-started/",
  combat = "/wiki/combat/",
  item = "/wiki/items/",
  block = "/wiki/blocks/";
const next = (id: string, label: string): [string, string] => [
  start + id + "/",
  label,
];
const fight = (id: string, label: string): [string, string] => [
  combat + id + "/",
  label,
];
const sheet = fight("character-sheet", "Character Sheet"),
  controls = fight("controls", "Combat controls");
const bell = next("first-bell", "The First Bell");
const styles: [string, string][] = [
  ["/skills/magic/", "Magic Staff"],
  ["/skills/dual-wield/", "Dual Wield"],
];
function build(
  id: string,
  name: string,
  description: string,
  materials: string,
  steps: string[],
  tip: string,
  blocks: string[],
  photo?: [string, string],
): Guide {
  return {
    category: "blocks",
    id,
    name,
    description,
    image:
      blocks[0] === "gathering-stone"
        ? icon("gathering_stone")
        : blockImageByName(blocks[0]),
    keywords: "build ideas " + blocks.join(" ").replaceAll("-", " "),
    parts: [
      { title: "What you’ll need", text: materials },
      {
        title: "Put it together",
        text: steps[0],
        steps: steps.slice(1),
        photo,
      },
      { title: "Try it out", text: tip },
    ],
    related: blocks.map((b) => [
      block + b + "/",
      b
        .split("-")
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(" "),
    ]),
  };
}
function blockImageByName(id: string) {
  return "/wiki/blocks/" + id + ".png";
}
const collector = "gathering-stone",
  belt = "runic-causeway",
  frame = "structural-frame",
  motor = "frame-motor";
export const guides: Guide[] = [
  {
    category: "getting-started",
    id: "first-steps",
    name: "Your first day",
    description:
      "Find your starter supplies, open your Hearthstone Core and choose what to try first.",
    image: icon("hearthstone_core"),
    keywords: "join beginner welcome bundle daily starter kit",
    parts: [
      {
        title: "Start in the yard",
        text: "Look for the spare parts chest. The floating words above it tell you what to do next. You have the workshop to yourself, so take your time. When the forge lights up, touch the glowing Hearthstone. If you’d like to head straight into the world, choose Skip tutorial in chat.",
        photo: [
          "yard",
          "The entrance to the Runic Salvage Yard with a floating rune above the workshop.",
        ],
      },
      {
        title: "Unpack your supplies",
        text: "When you leave the tutorial for the first time, look for a wooden sword, pickaxe and shovel, 10 steak, an XP Scroll I and 64 Magic Runes. You’ll also have a Survival Guide and your Hearthstone Core.",
        steps: [
          "Set your spawn at a bed. Use a Magic Rune and choose Bedbound to return there. It costs two runes. Stand still for three seconds.",
          "Open your Hearthstone Core or type /hearthstone. Choose Go to Tutorial, then Start at the Salvage Yard or The First Bell.",
          "Short on tools? Look for the wooden pickaxe on the bottom row. You can claim another starter bundle every 24 hours. The runes are a first-day gift.",
        ],
        photo: [
          "core",
          "The Hearthstone Core menu with the wooden pickaxe in the bottom row.",
        ],
      },
      {
        title: "Pick your first goal",
        text: "Like building? Start with a Hearthstone to claim a home. Enjoy fighting? Take your new weapon out against hostile mobs, then check the Skill Journal for your next unlock. You can switch weapons as often as you like.",
      },
    ],
    related: [
      next("salvage-yard", "Start the Salvage Yard"),
      ["/wiki/settlements/", "Claim a home"],
      sheet,
      ["/skills/", "Skill Journal"],
    ],
  },
  {
    category: "getting-started",
    id: "salvage-yard",
    name: "Runic Salvage Yard",
    description:
      "Repair a broken line and follow your first delivery to the forge.",
    image: shot("spares"),
    keywords: "tutorial chest rail conveyor",
    parts: [
      {
        title: "Open the spare parts chest",
        text: "Walk up to the chest under the hanging rune. Open it and take the spare Runic Causeway. Follow the purple and gold tiles toward the forge.",
        photo: [
          "spares",
          "Spare parts chest beside the marked path in the Salvage Yard.",
        ],
      },
      {
        title: "Place the Causeway",
        text: "Find the copper square between the glowing tiles. Place your spare there. Watch the delivery travel along the repaired line. When the forge lights up, touch the floating Hearthstone to continue. Leave one inventory slot free when you get home for your first Gathering Stone.",
        photo: [
          "gap",
          "The copper square between the two ends of the broken Causeway.",
        ],
      },
    ],
    related: [
      next("ironwood-grove", "Next stop · Ironwood Grove"),
      [block + belt + "/", "Build a Runic Causeway"],
    ],
  },
  {
    category: "getting-started",
    id: "ironwood-grove",
    name: "Ironwood Grove",
    description:
      "Turn three iron blossoms into a pickaxe without carrying the iron yourself.",
    image: shot("grove"),
    keywords: "tutorial gathering stone gatherer iron tree fabricator sticks",
    parts: [
      {
        title: "Gather the iron",
        text: "Place the Gathering Stone on the barrel beside the pink tree. Watch the loose iron drift toward it and roll away along the Causeway. This tree grows extra quickly for the lesson.",
        photo: [
          "stone",
          "Gathering Stone beneath the pink canopy at the start of the line.",
        ],
      },
      {
        title: "Show the Fabricator a pickaxe",
        text: "Place the Runic Fabricator where the line leads. Open it. You’ll get two sticks for the handle.",
        steps: [
          "Select the green squares across the top for the iron head.",
          "Choose the center square and the square below it for the handle.",
          "Look for the pickaxe in the preview. Follow it down the line, open the tool chest and head back to the Hearthstone.",
        ],
        photo: [
          "craft",
          "The Fabricator grid with the first square highlighted and the In and Out rows below.",
        ],
      },
    ],
    related: [
      bell,
      ["/wiki/builds/pickaxe-factory/", "Build a pickaxe workshop at home"],
    ],
  },
  {
    category: "getting-started",
    id: "first-bell",
    name: "The First Bell",
    description:
      "Borrow a practice kit, meet the Bellkeeper and choose your first weapon.",
    image: shot("rack"),
    keywords: "tutorial foundry boss bellringer dawnbronze ingot apprentice",
    parts: [
      {
        title: "Try all four weapons",
        text: "Take a weapon from the rack on the left wall to borrow all four. Try the sword and axe up close or fire bolts from farther away. You’ll return the practice kit when you leave, so switch freely.",
        photo: [
          "rack",
          "The practice rack holds a stone sword, a stone axe and two staffs.",
        ],
      },
      {
        title: "Light the targets",
        text: "Stand close and hit the copper plate with the sword or axe. Move to the pale line and aim a staff at the middle of each disc. Wait for your bolt to recharge between shots. The practice runes refill on their own.",
      },
      {
        title: "Cross the Cinder Court",
        text: "Follow the pale floor through the north gate. Stop the Skitter and watch for the Rivet Guard. Step sideways off the stripes, then strike while the guard recovers. Watch for a second Skitter. All three rivets light up when the court is clear.",
        photo: [
          "foundry",
          "Orange stripes mark the Rivet Guard’s attack. Move to either side.",
        ],
      },
      {
        title: "Open the Resonant Ward",
        text: "Hit the gold gong beside the purple barrier with your weapon or a staff bolt. Walk through to the quiet landing. If you get knocked out twice, use the practice runes in slot 9 for slower warnings and less damage.",
        photo: [
          "ward",
          "The gold gong is just to the right of the glowing purple ward.",
        ],
      },
      {
        title: "Show the Bellkeeper strategy",
        spoiler: true,
        text: "Watch the floor before you swing. If you get knocked out, you’ll get another try.",
        steps: [
          "Step sideways out of the stripes. When a ring appears, get outside its teeth.",
          "Move in while the hammer is stuck. Back away as soon as the keeper recovers.",
          "When the ward appears, turn to either wall gong. Strike its gold center with a weapon or a bolt. Hit the keeper while it kneels.",
        ],
        photo: [
          "keeper",
          "The Bellkeeper raises its hammer above the striped lane.",
        ],
      },
      {
        title: "Claim your keepsake",
        text: "Your first victory unlocks Bellringer and earns a Dawnbronze Ingot and one Apprentice’s weapon. Choose one of the four floating weapons at the Dawn Gate and confirm your choice. Walk through the light to enter the world or return to where you started. Need time to decide? Open First Bell Reward in your Hearthstone Core later. Make room in your inventory before you claim. Replays are for practice.",
        photo: [
          "gate",
          "The Dawn Gate between two melee weapons and two staffs.",
        ],
      },
    ],
    related: [
      [item + "apprentice-weapons/", "Choosing a weapon"],
      [item + "dawnbronze-ingot/", "Dawnbronze Ingot"],
      controls,
    ],
  },
  {
    category: "combat",
    id: "character-sheet",
    name: "Your Character Sheet",
    description:
      "Spend your points, change your build and see what your gear adds.",
    image: icon("character"),
    keywords:
      "attributes respec reset level 50 experience xp health mana stamina stats gold",
    parts: [
      {
        title: "You earned a point. Where should it go?",
        text: "Open Character Sheet in the Hearthstone Core or type /stats. Training skills also earns character XP, even in a skill you’ve mastered. XP Scrolls raise a skill without adding character XP. You start at level 0 and earn one point each level up to 50. Your weapon skills keep their own levels when you switch.",
        steps: [
          "Choose Health if you often fall before you can get away.",
          "Choose Stamina for stronger weapon attacks and more Dual Wield moves.",
          "Choose Mana for stronger spells and more casts between breaks.",
        ],
        photo: [
          "sheet",
          "The Character Sheet with Health, Stamina and Mana above the ratings row.",
        ],
      },
      {
        title: "Spend or start over",
        text: "Select +256 under the stat you want. Choose one point, five or all you have left. To try a different build, choose Respec and confirm. It costs 1,000 Gold from your Coins wallet. You get all your points back and keep your levels, skills and gear.",
      },
      {
        title: "Give yourself a breather",
        text: "Mana and Stamina start to refill after three seconds without spending them. Your hearts still show your whole Health bar, even as it grows. Your maximum helps determine how hard you hit, so a nearly empty bar won’t weaken your next attack.",
      },
    ],
    related: [
      fight("equipment", "Equipment"),
      fight("damage", "Damage and power"),
      controls,
    ],
  },
  {
    category: "combat",
    id: "controls",
    name: "Combat controls",
    description:
      "Cast your first bolt, build Momentum and move the ability bar.",
    image: icon("dual_wield"),
    keywords: "hotkeys HUD keybinds shift stamina Q F skill bar",
    parts: [
      {
        title: "Choose a fighting style",
        text: "Hold a Fire Staff or Water Staff and carry Magic Runes. L-Click or R-Click fires a bolt for one rune and no Mana. For Dual Wield, put a sword, axe or Iron Dagger in each hand. L-Click to attack. Wait for each swing to recharge to fill the three Momentum diamonds.",
        photo: [
          "journal",
          "The Skill Journal with the combat skills in the left column.",
        ],
      },
      {
        title: "Read the buttons",
        text: "The up arrow ⇧ means hold Shift. These are the starting controls. Skills light up as you unlock them.",
        steps: [
          "Q and F use the first two abilities.",
          "⇧ L-Click and ⇧ R-Click use the other two.",
          "⇧ F uses your ultimate. Allow a second and a half between abilities. Each move also has its own cooldown.",
        ],
      },
      {
        title: "Make it yours",
        text: "Open your skill in the Skill Journal and choose Abilities to change the four regular slots. In the Hearthstone Core, set the skill bar to bottom left, center or off. Put your weapon away to get your usual controls back.",
        photo: ["traits", "Dual Wield in the Skill Journal."],
      },
    ],
    related: [...styles, sheet],
  },
  {
    category: "combat",
    id: "damage",
    name: "Damage and power",
    description:
      "Compare weapons and find out why the same attack can hit harder next time.",
    image: icon("iron_dagger"),
    keywords: "spell damage weapon power critical crit penetration",
    parts: [
      {
        title: "Compare two weapons",
        text: "Equip one weapon, open /stats and note your power. Swap weapons and refresh with the gold arrows. Try a few hits on the same kind of enemy before you decide which feels better.",
      },
      {
        title: "Match your gear to your attacks",
        text: "Staff spells draw on Spell Damage and maximum Mana. A better wood or an anvil upgrade can make the same bolt hit harder. Each spell uses that power differently.",
        steps: [
          "Weapon Power grows with Weapon Damage and maximum Stamina. With two weapons, your main hand contributes more. Put the stronger weapon there first.",
          "Critical chance tells you how often you might land an extra-hard hit. Critical damage tells you how much stronger it can be.",
          "Penetration helps your hits get through defenses. You’ll notice it most against well-protected enemies.",
        ],
      },
    ],
    related: [
      fight("resistances", "Resistances"),
      fight("reports", "Read a Combat Report"),
      [item + "staff-upgrades/", "Upgrade a staff"],
    ],
  },
  {
    category: "combat",
    id: "resistances",
    name: "Resistances",
    description: "Choose protection for the hit that keeps catching you.",
    image: icon("shield"),
    keywords:
      "armor defence defense frost kinetic water physical spell resistance incoming damage",
    parts: [
      {
        title: "Check Incoming Damage",
        text: "Open your Character Sheet and look at Incoming Damage, or type /stats preview. Try swapping one piece of armor, then check again. Lower incoming hits mean better protection against that attack.",
      },
      {
        title: "Match the danger",
        text: "Start with the kind of hit you’re taking. Some attacks have a second damage type, so more than one defense can help.",
        steps: [
          "For a heavy blow, look at Physical and Kinetic resistance. Kinetic also helps with falls.",
          "For poison, check Physical and Poison resistance.",
          "For magic, start with Spell Resistance. Fire, Frost and Water resistance help against their matching spells. Arcane hits use Spell Resistance.",
          "Critical Resistance softens critical hits. True damage goes through resistance, so try to dodge it.",
        ],
      },
    ],
    related: [
      fight("effects", "Buffs and debuffs"),
      fight("reports", "Combat Report"),
      sheet,
    ],
  },
  {
    category: "combat",
    id: "equipment",
    name: "Equipment and set bonuses",
    description:
      "See which pieces you’re wearing and which bonuses are active.",
    image: icon("armor"),
    keywords: "armor gear wizard vestments",
    parts: [
      {
        title: "Look at your gear",
        text: "Choose Equipment on your Character Sheet or type /stats gear. Check your head, chest, legs and feet. Put on a different piece in your inventory, then refresh the menu to see what changed.",
        photo: [
          "gear",
          "Head, Chest, Legs and Feet slots above the set bonuses.",
        ],
      },
      {
        title: "Before you swap a single piece",
        text: "Check Equipped Set Bonuses. Wearing several pieces of one set can unlock extra effects. Replacing one piece might cost you a bonus even if the new piece looks stronger on its own.",
      },
    ],
    related: [
      sheet,
      fight("resistances", "Choosing protection"),
      [item + "wizard-vestments/", "Wizard’s Vestments"],
    ],
  },
  {
    category: "combat",
    id: "effects",
    name: "Buffs and debuffs",
    description: "Find out why your stats changed in the middle of a fight.",
    image: icon("magic"),
    keywords: "active effects burning maim breach vulnerability",
    parts: [
      {
        title: "Look for the honey bottle",
        text: "Open Active Effects on your Character Sheet or type /stats effects. Green helps you, red hinders you and gray means the effect is sitting out. Use the clock to check how much time is left.",
      },
      {
        title: "Decide when to back away",
        text: "Breach lowers a defense. Vulnerability makes matching hits hurt more. If either appears, give yourself room until it wears off. Maim weakens your attacks. Burning keeps hurting its target after the spell lands.",
      },
    ],
    related: [
      fight("mountain-king", "The Mountain King"),
      fight("reports", "Combat Report"),
    ],
  },
  {
    category: "combat",
    id: "reports",
    name: "Read a Combat Report",
    description: "Look back at a close fight and see what made the difference.",
    image: icon("report"),
    keywords: "stats combat log damage summary",
    parts: [
      {
        title: "Start with one hit",
        text: "Open Combat Report on the Character Sheet or type /stats combat. Hover over a hit to see what changed its damage. For a quick recap in chat, use /stats report.",
      },
      {
        title: "Try one change",
        text: "If a spell caught you twice, check whether your defenses dropped after the first hit. Next time, wait out the effect or try a piece with matching resistance. Compare the same attack in the next report.",
      },
    ],
    related: [
      fight("damage", "Damage and power"),
      fight("effects", "Active Effects"),
    ],
  },
  {
    category: "combat",
    id: "mountain-king",
    name: "The Mountain King",
    description:
      "Watch the ground, sidestep the beam and know when to back away.",
    image: shot("beam"),
    keywords: "boss crystal stomp boulder slam landslide",
    parts: [
      {
        title: "Follow the blue sparks",
        text: "When you meet the King, pick one sparkling point and focus your attacks there. The ankles are easiest to reach with a sword. With a bow or staff, try a knee, elbow, eye or the right shoulder. A cracked spot stays spent, so look for fresh sparks when he stands up.",
        steps: [
          "Crack one point to make him kneel. Wait until he’s down, then aim at the open chest.",
          "You have up to ten seconds. If you see Core Overload, break a glowing seal or get outside the ring.",
        ],
        photo: [
          "king",
          "The Mountain King on one knee with its chest exposed.",
        ],
      },
      {
        title: "Dodge the beam",
        text: "When you see the beam line, move across it. Running straight away keeps you in its path. Leave yourself room on either side before you move in.",
        photo: [
          "beam",
          "The Mountain King aiming its chest beam along the bright line.",
        ],
      },
      {
        title: "Pick your opening",
        text: "Step clear of the ground markings before a slam or eruption. After a Twin Fist Slam hits you, Physical Breach makes the next blow more dangerous. A chest beam can leave you with Spell Breach. Let the effect fade before you risk another hit.",
      },
    ],
    related: [
      fight("effects", "Buffs and debuffs"),
      fight("resistances", "Resistances"),
    ],
  },
  build(
    "item-collector",
    "A tidy collection point",
    "Gather loose drops into a chest.",
    "A Gathering Stone and a chest.",
    [
      "Sink the chest into the floor.",
      "Put the stone on top, level with the drops.",
      "Open the stone and choose the down arrow. Leave the runes glowing.",
    ],
    "Drop a spare block a few steps away. If it stays put, check for walls and make sure it’s on the same floor, within eight blocks.",
    [collector],
  ),
  build(
    "conveyor",
    "Your first conveyor",
    "Carry items to storage across the workshop.",
    "A handful of Runic Causeways, a hopper and a chest.",
    [
      "Place a chest at the far end and point a hopper into it.",
      "Lay a line of Causeways toward the hopper. Keep the tiles level.",
      "Watch the flow. Sneak and use an empty hand on a tile to reverse it.",
    ],
    "Drop one item on the first tile and follow it. Check the last tile before any spot where it stops.",
    [belt],
  ),
  build(
    "iron-collection",
    "An iron harvest",
    "Catch drops under an Iron Tree.",
    "An Iron Tree, a Gathering Stone and a chest.",
    [
      "Find an open spot at ground level near the trunk.",
      "Bury the chest beneath that spot and place the stone above it.",
      "Choose downward output and keep the ground clear between the tree and stone.",
    ],
    "Test with a loose ingot while you wait for the next harvest. The tutorial tree grows faster than the one at home.",
    [collector],
    ["stone", "The collection point beside the tutorial tree."],
  ),
  build(
    "sorting",
    "A three-way sorting room",
    "Send iron, wood and everything else to separate bins.",
    "A Runic Sorter, Causeways and three hoppers leading into chests.",
    [
      "Face the silver intake and run the line into it.",
      "Place hoppers at the left, right and back. Point each into its own chest.",
      "Set an iron filter on amber to your left and a wood filter on teal to your right. Leave violet at the back for everything else.",
    ],
    "Send iron, a matching log and a piece of dirt down the line. If they split evenly, use the comparator to switch back to filters.",
    ["runic-sorter", belt],
    ["sorter", "A side output and a line of Runic Causeways at the Sorter."],
  ),
  build(
    "pickaxe-factory",
    "A pickaxe workshop",
    "Make iron pickaxes like the one in Ironwood Grove.",
    "A Runic Fabricator, iron ingots, sticks, Causeways, a hopper and a chest.",
    [
      "Open the Fabricator and use its recipe grid.",
      "Set iron across the top and sticks in the two remaining middle squares. Look for an iron pickaxe in the preview.",
      "Place three ingots and two sticks in In. Choose Continuous. Take the pickaxe from Out.",
      "For automatic collection, run a Causeway from the violet back to a hopper feeding your chest. Feed ingredients into the silver-blue front.",
    ],
    "If iron arrives but nothing crafts, check the sticks. At home you supply both ingredients.",
    ["runic-fabricator", belt, collector],
  ),
  build(
    "elevator",
    "A workshop lift",
    "Ride a small platform between floors.",
    "Structural Frames, a Frame Motor and a lever.",
    [
      "Join frames face to face to make a platform. Add a vertical strip of connected frames along one edge, extending below the platform.",
      "Set a motor beside the strip with its contact face touching a frame. Leave a clear shaft.",
      "With an empty hand, rotate the arrow upward. Attach the lever and switch it on.",
    ],
    "Players and mobs can ride the platform. Try a short trip before adding decoration. Keep a frame beside the motor all the way up. Stop and rotate the arrow downward for the ride back.",
    [motor, frame],
  ),
  build(
    "bridge",
    "A sliding bridge",
    "Slide a walkway across a gap.",
    "Structural Frames, a Frame Motor, a lever and optional decorative blocks.",
    [
      "Build the deck back from the edge. Leave a tail long enough to stay on the motor when the bridge reaches the far side.",
      "Place the motor under the deck near the edge. Turn the arrow toward the gap with an empty hand.",
      "Power the motor. Keep the far landing and both sides clear of anything in the deck’s path.",
    ],
    "Turn the power off and reverse the arrow to draw the bridge back. Once both directions work, use planks on the frames to match your path.",
    [frame, motor],
  ),
];
