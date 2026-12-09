/**
 * The single source of truth for the docs navigation.
 *
 * Adding a page is two steps and only two steps:
 *   1. create `src/app/(docs)/<segment>/page.mdx`
 *   2. add an entry here
 *
 * Everything else — the sidebar, the ⌘K search index, the prev/next pager
 * at the foot of each page, the page <title> — is derived from this list.
 * A page that exists but isn't listed here is reachable by URL but
 * invisible; that's a bug, not a feature.
 */

export type NavItem = {
  title: string;
  href: string;
  /** Shown under the title in search results. Keep it to one line. */
  description?: string;
  /** Extra search terms that don't belong in the visible title. */
  keywords?: string[];
};

export type NavGroup = {
  title: string;
  items: NavItem[];
};

export const nav: NavGroup[] = [
  {
    title: "Get started",
    items: [
      {
        title: "Introduction",
        href: "/",
        description: "What ResourcePack AI is and how the pieces fit together.",
        keywords: ["overview", "about", "home"],
      },
      {
        title: "Quickstart",
        href: "/quickstart",
        description: "From an empty pack to a block you can stand next to.",
        keywords: ["start", "first pack", "tutorial"],
      },
    ],
  },
  {
    title: "Building",
    items: [
      {
        title: "Generating with AI",
        href: "/generating",
        description: "Writing prompts that produce something worth editing.",
        keywords: [
          "ai",
          "builder",
          "prompt",
          "iterate",
          "generate",
          "notify",
          "notification",
          "email",
          "discord",
          "dm",
        ],
      },
      {
        title: "Chat",
        href: "/chat",
        description: "Describe a whole pack and get a plan to generate, with prices.",
        keywords: ["chat", "assistant", "plan", "whole pack", "batch", "theme", "many at once", "conversation"],
      },
      {
        title: "Models",
        href: "/models",
        description: "Cubes, bones, painting, and how a model gets in-game.",
        keywords: [
          "3d",
          "blockbench",
          "cube",
          "element",
          "uv",
          "display",
          "bones",
          "carrier",
          "give",
          "custom model data",
        ],
      },
      {
        title: "Animations",
        href: "/animations",
        description: "Keyframes in the editor, playback on your server.",
        keywords: ["animate", "keyframe", "trigger", "rig", "loop", "right click"],
      },
      {
        title: "Vehicles",
        href: "/vehicles",
        description: "A model with a job: seats, handling, an animation per state, sounds and effects.",
        keywords: [
          "vehicle",
          "car",
          "boat",
          "plane",
          "drive",
          "seat",
          "driver",
          "passenger",
          "convert",
          "state",
          "rig",
          "animate with ai",
        ],
      },
      {
        title: "Mobs",
        href: "/mobs",
        description: "A model turned into a creature: behavior, health, animations, sounds and drops.",
        keywords: ["mob", "entity", "creature", "monster", "boss", "spawn", "spawn egg", "drops", "loot", "hostile", "convert"],
      },
      {
        title: "Blocks",
        href: "/blocks",
        description: "The pixel editor, and what a block texture becomes in a pack.",
        keywords: [
          "pixel",
          "paint",
          "draw",
          "png",
          "layers",
          "16x16",
          "texture",
          "override",
          "resolution",
          "render type",
        ],
      },
      {
        title: "Items",
        href: "/items",
        description: "Sprites that reach a player's hand, hotbar and inventory.",
        keywords: ["sprite", "icon", "hotbar", "inventory", "itemstack", "item"],
      },
      {
        title: "Armor",
        href: "/armor",
        description: "Reskinning a vanilla armor set, worn on the player.",
        keywords: [
          "armor",
          "armour",
          "helmet",
          "chestplate",
          "leggings",
          "boots",
          "leather",
          "dye",
          "equipment",
          "turtle shell",
        ],
      },
      {
        title: "GUIs",
        href: "/guis",
        description: "Reskinning a screen, Custom GUIs for MC GUI, and what a pack can't change.",
        keywords: ["gui", "screen", "inventory", "menu", "chest", "draw-only", "custom gui", "mcgui", "html"],
      },
      {
        title: "Tooltips",
        href: "/tooltips",
        description: "Design the box an item shows on hover: icon, name, stats, abilities, bars, animated.",
        keywords: ["tooltip", "lore", "item", "hover", "rpg", "stats", "rarity", "tooltip_style", "give"],
      },
      {
        title: "HUD",
        href: "/hud",
        description: "The overlay drawn over the world — hearts, hunger, the hotbar, the crosshair.",
        keywords: [
          "hud",
          "heart",
          "health",
          "hunger",
          "food",
          "armor",
          "armour",
          "hotbar",
          "crosshair",
          "experience bar",
          "boss bar",
          "overlay",
        ],
      },
      {
        title: "Dialogs",
        href: "/dialogs",
        description: "Minecraft's own dialog screens, designed in Studio: menus, shops and guides with buttons, item slots and pages.",
        keywords: [
          "dialog",
          "dialogue",
          "menu",
          "button",
          "1.21.6",
          "notice",
          "confirmation",
          "form",
          "input",
          "prompt",
        ],
      },
      {
        title: "Icons",
        href: "/icons",
        description: "Bitmap glyphs for chat, signs and books.",
        keywords: [
          "font",
          "glyph",
          "emoji",
          "icon",
          "unicode",
          "pua",
          "codepoint",
          "tellraw",
        ],
      },
      {
        title: "Rank Tags",
        href: "/rank-tags",
        description: "The badge in front of a player's name, for a LuckPerms prefix or suffix.",
        keywords: [
          "rank",
          "tag",
          "prefix",
          "suffix",
          "luckperms",
          "badge",
          "owner",
          "vip",
          "chat",
        ],
      },
      {
        title: "Sounds",
        href: "/sounds",
        description: "Replacing a vanilla noise, or adding a new event you play by command.",
        keywords: [
          "sound",
          "audio",
          "ogg",
          "vorbis",
          "playsound",
          "sounds.json",
          "event",
          "category",
        ],
      },
      {
        title: "Emotes",
        href: "/emotes",
        description: "Player animations: generated or keyed by hand, with models, other players, or worn while moving.",
        keywords: ["emote", "dance", "wave", "player animation", "cast", "prop", "movement group",
          "walk cycle", "idle", "sprint", "sneak", "worn"],
      },
      {
        title: "Shaders",
        href: "/shaders",
        description: "Custom HUD overlays you draw and place anywhere, with values that update live.",
        keywords: [
          "shader",
          "overlay",
          "hud",
          "paint",
          "progress bar",
          "health bar",
          "placeholder",
          "action bar",
          "boss bar",
          "player head",
        ],
      },
      {
        title: "Text Effects",
        href: "/text-effects",
        description: "Text that waves, burns or shines, in chat, item names, titles and menus.",
        keywords: ["text effect", "effect", "fx", "rainbow", "wave", "fire", "glow", "preset", "chat", "colour", "color"],
      },
      {
        title: "VFX",
        href: "/vfx",
        description: "Spell and ability effects drawn in the world: slashes, storms, black holes.",
        keywords: ["vfx", "effect", "spell", "ability", "particles", "slash", "lightning", "preset", "cast"],
      },
      {
        title: "Transitions",
        href: "/transitions",
        description: "Full-screen transitions that cover the screen while your server teleports someone, then uncover it.",
        keywords: ["stinger", "transition", "wipe", "iris", "fade", "splat", "teleport", "loading", "title", "cutscene"],
        },
        {
        title: "Loading Screens",
        href: "/loading-screens",
        description: "Restyle the screen Minecraft shows while your pack loads: colors, logo, effects, bar.",
        keywords: ["loading screen", "mojang", "splash", "logo", "progress bar", "reload", "f3+t", "background"],
      },
      {
        title: "Skins",
        href: "/skins",
        description: "Player skins: generated, imported or painted, and put on in game.",
        keywords: ["skin", "player skin", "steve", "alex", "slim", "classic", "outer layer", "mineskin"],
      },
    ],
  },
  {
    title: "Testing in Minecraft",
    items: [
      {
        title: "Our test server",
        href: "/testing/test-server",
        description: "play.resourcepack.ai — a lobby and a private world of your own.",
        keywords: ["sandbox", "lobby", "portal", "play", "world"],
      },
      {
        title: "RP Engine on your server",
        href: "/testing/plugin",
        description: "What RP Engine adds to a Paper or Spigot server, and how to install it.",
        keywords: [
          "plugin",
          "spigot",
          "paper",
          "jar",
          "install",
          "download",
          "server",
          "link",
          "sync",
          "emote",
          "commands",
          "library",
          "engine",
        ],
      },
      // "Your own server" is held back from launch (owner call, 2026-08-08).
      // The page itself is parked at app/(docs)/testing/_your-server — the
      // underscore keeps Next from routing it. To bring it back: rename the
      // folder, restore this entry, and re-add the links the removal commit
      // lists.
      // {
      //   title: "Your own server",
      //   href: "/testing/your-server",
      //   description: "Install the plugin, run /link, push packs to your players.",
      //   keywords: ["plugin", "spigot", "paper", "sync", "pairing code", "link"],
      // },
    ],
  },
  {
    title: "Resource packs",
    items: [
      {
        title: "Packs",
        href: "/packs",
        description: "Creating and managing a pack, and which Minecraft versions it works on.",
        keywords: ["pack", "create", "rename", "duplicate", "delete", "banner", "version", "1.19", "1.21"],
      },
      {
        title: "Importing",
        href: "/importing",
        description: "Bring an existing Resource Pack .zip in, with a review of what converts.",
        keywords: ["import", "zip", "upload pack", "existing pack", "convert", "overlay"],
      },
      {
        title: "Exporting",
        href: "/exporting",
        description: "The nine exports, what lands in the file, and how to install it.",
        keywords: [
          "export",
          "download",
          "zip",
          "mcpack",
          "geyser",
          "bedrock",
          "version",
          "itemsadder",
          "modelengine",
          "nexo",
          "oraxen",
          "craftengine",
          "emoji",
          "furniture",
          "glyphs",
          "bbmodel",
          "blueprint",
          "plugin",
        ],
      },
      {
        title: "Bedrock and Geyser",
        href: "/bedrock",
        description: "Getting a pack to Bedrock players: Geyser, RP Engine, or a Bedrock world.",
        keywords: ["bedrock", "geyser", "mcpack", "pocket edition", "console", "mobile", "custom_mappings", "cross-play", "crossplay"],
      },
      {
        title: "Moving assets between packs",
        href: "/moving-assets",
        description: "Copy or move assets to another pack, and what gets rebuilt.",
        keywords: ["move", "copy", "transfer", "another pack", "duplicate"],
      },
      {
        title: "Collaborators",
        href: "/collaborators",
        description: "Let other people work on a pack, and decide how much of it.",
        keywords: [
          "member",
          "members",
          "collaborator",
          "sub user",
          "subuser",
          "invite",
          "invitation",
          "team",
          "share",
          "permission",
          "access",
          "editor",
          "viewer",
        ],
      },
    ],
  },
  {
    title: "Platform",
    items: [
      // Moved here from "Testing in Minecraft" (owner call, 2026-08-17):
      // distribution is an account-level surface with its own sidebar page in
      // studio, not a way of testing a pack.
      {
        title: "Hosting",
        href: "/distribution",
        description: "Serve your pack to your own server's players, on whatever version they run.",
        keywords: [
          "hosting",
          "distribution",
          "distribute",
          "server",
          "publish",
          "release",
          "server.properties",
          "resource-pack",
          "viaversion",
          "players",
          "analytics",
          "host",
        ],
      },
      {
        title: "Teams",
        href: "/teams",
        description: "Share every pack and one pool of credits, on one invoice.",
        keywords: [
          "team",
          "teams",
          "seat",
          "seats",
          "studio",
          "organisation",
          "organization",
          "shared credits",
          "pooled credits",
          "pool",
          "invoice",
          "roles",
          "owner",
          "admin",
          "member",
          "audit log",
          "spend",
        ],
      },
      {
        title: "Bring your own key",
        href: "/own-key",
        description: "Run 3D model generation on your own OpenAI or Anthropic key instead of your AI Credits.",
        keywords: ["byok", "own key", "openai", "anthropic", "claude", "api key", "key", "3d models", "orchestrator", "billing"],
      },
      {
        title: "Affiliate program",
        href: "/affiliate",
        description: "Share a link, earn a share of what everyone who joins through it spends.",
        keywords: [
          "affiliate",
          "referral",
          "refer",
          "ref link",
          "commission",
          "earn",
          "revenue share",
          "partner",
          "creator",
        ],
      },
    ],
  },
];

/** Every page in sidebar order — the order the pager walks. */
export const flatNav: NavItem[] = nav.flatMap((group) => group.items);

/** The previous/next page relative to `href`, for the footer pager. */
export function navNeighbours(href: string): {
  previous?: NavItem;
  next?: NavItem;
} {
  const index = flatNav.findIndex((item) => item.href === href);
  if (index === -1) return {};
  return {
    previous: index > 0 ? flatNav[index - 1] : undefined,
    next: index < flatNav.length - 1 ? flatNav[index + 1] : undefined,
  };
}

/** The group a page belongs to — shown as the eyebrow above its title. */
export function navGroupOf(href: string): string | undefined {
  return nav.find((group) => group.items.some((item) => item.href === href))?.title;
}

// Neither the API Reference, RP Engine nor the other plugins are here. Each is
// a separate top-level section with its own tree (lib/api-nav.ts,
// lib/engine-nav.ts, lib/plugins-nav.ts); see SectionTabs for why they are
// split rather than grouped. The API's is derived from the spec; the other two
// are hand-written like this one.

/** Off-site links in the top bar. */
export const externalLinks = [
  { title: "Studio", href: "https://studio.resourcepack.ai" },
  { title: "Discord", href: "https://resourcepack.ai/discord" },
];
