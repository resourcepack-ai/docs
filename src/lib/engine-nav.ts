/**
 * RP Engine's own navigation.
 *
 * Deliberately NOT part of `lib/nav.ts`. RP Engine is a plugin you install on
 * a Minecraft server; the rest of the documentation is a web app you sign into.
 * Somebody reading one is almost never reading the other in the same sitting,
 * and a single sidebar holding both buries thirty pages about YAML under a
 * heading somebody scrolls past — see `SectionTabs` for the same argument
 * about the API Reference.
 *
 * Hand-written, like the docs tree and unlike the API's, because prose pages
 * are hand-written. Adding a page is two steps:
 *   1. create `src/app/(engine)/rp-engine/<segment>/page.mdx`
 *   2. add an entry here
 *
 * A page that exists but is not listed is reachable by URL and invisible
 * everywhere else, which is a bug rather than a draft.
 *
 * **One feature per page.** Recipes, entities and liquids were one page once
 * and it was three unrelated things sharing a URL: nobody looking for one of
 * them was helped by the other two being above it, the table of contents was
 * the only way to find anything, and no page could grow without making its
 * neighbours harder to read. A short page is not a problem — a page that is
 * two answers to two questions is.
 */

import type { NavItem } from "@/lib/nav";

export const ENGINE_ROOT = "/rp-engine";

/**
 * A page, optionally with pages underneath it.
 *
 * <p>Two levels and no more. The sidebar collapses, so a third would be a
 * thing to open twice before reading — and the depth is doing organisational
 * work rather than describing anything real about the pages.
 */
export type EngineItem = NavItem & { items?: NavItem[] };

export type EngineGroup = { title: string; items: EngineItem[] };

/**
 * The groups are the order somebody meets the plugin in: what it is, how a
 * pack is put together, then each kind of content, then the models, then what
 * happens at runtime, then everything that is somebody else's plugin.
 */
export const engineNav: EngineGroup[] = [
  {
    title: "Get started",
    items: [
      {
        title: "Overview",
        href: "/rp-engine",
        description: "What RP Engine is, and what it holds.",
        keywords: ["rp engine", "rpengine", "plugin", "spigot", "paper", "itemsadder", "modelengine"],
      },
      {
        title: "Installing",
        href: "/rp-engine/install",
        description: "The jar, what your server needs, getting the pack to players, and your first item.",
        keywords: ["install", "setup", "jar", "1.19.4", "java 17", "first item", "quickstart"],
      },
      {
        title: "Minecraft versions",
        href: "/rp-engine/versions",
        description: "What works on which version, and what an older one costs you.",
        keywords: [
          "version", "versions", "1.19.4", "1.20", "1.21", "supported", "compatibility",
          "pack format", "floor", "legacy", "custom model data", "java 17",
        ],
      },
    ],
  },
  {
    title: "How a pack works",
    items: [
      {
        title: "The content folder",
        href: "/rp-engine/content",
        description: "How a pack is laid out on disk, and what pack.yml says.",
        keywords: ["content", "folder", "layout", "pack.yml", "assets", "overrides", "yaml"],
      },
      {
        title: "IDs and namespaces",
        href: "/rp-engine/ids",
        description: "One id for everything, and why it needs no numbers.",
        keywords: ["id", "namespace", "resource location", "custom model data", "item_model", "reserved"],
      },
      {
        title: "Bundles",
        href: "/rp-engine/bundles",
        description: "The built zips, and holding more than one at a time.",
        keywords: ["bundle", "zip", "stack", "default-bundle", "lobby", "swap"],
      },
      {
        title: "Reloading",
        href: "/rp-engine/reloading",
        description: "What a reload replaces, and what survives it.",
        keywords: ["reload", "rebuild", "orphan", "purge", "restart", "persistence"],
      },
      {
        title: "Editing in a browser",
        href: "/rp-engine/editing",
        description: "Open your own content in the editors, and write it back.",
        keywords: ["edit", "editor", "browser", "blockbench", "texture", "vehicle",
          "model editor", "pixel editor", "link", "no account", "send to server"],
      },
    ],
  },
  {
    title: "Content",
    items: [
      {
        title: "Models",
        href: "/rp-engine/models",
        description: "Putting a model down at its real size, and what it collides with.",
        keywords: ["model", "place", "furniture", "display entity", "facing", "hitbox", "solid"],
        items: [
          {
            title: "Seats, light and surfaces",
            href: "/rp-engine/placement-options",
            description: "Sitting on a model, lighting a room, and where one may go.",
            keywords: ["seat", "sit", "chair", "light", "lamp", "surface", "wall", "ceiling"],
          },
          {
            title: "Working furniture",
            href: "/rp-engine/furniture",
            description: "Containers, jukeboxes, lamps and doors a click switches, sofas that join, and pieces that grow.",
            keywords: ["storage", "container", "chest", "cabinet", "wardrobe", "shulker", "jukebox", "music disc",
              "state", "lamp", "door", "toggle", "sofa", "connect", "grow", "crop", "sapling", "evolution"],
          },
          {
            title: "Animation",
            href: "/rp-engine/animation",
            description: "Keyframes from Blockbench or Studio: when they play, speed, blending, layers and masks.",
            keywords: ["animation", "bbmodel", "blockbench", "keyframe", "bone", "rig", "export",
              "loop", "hold", "once", "speed", "priority", "blend", "crossfade", "door", "playback",
              "layer", "weight", "mask", "bones", "overlay", "wave", "walk"],
          },
          {
            title: "Bones that do something",
            href: "/rp-engine/bones",
            description: "Heads, hitboxes, seats and nametags, from the bone's name.",
            keywords: ["bone", "head", "hitbox", "seat", "mount", "nametag", "modelengine", "prefix"],
          },
          {
            title: "Putting one on a mob",
            href: "/rp-engine/mobs",
            description: "Wearing a model on an entity another plugin spawned.",
            keywords: ["bind", "unbind", "mob", "entity", "boss", "npc", "invisible"],
          },
        ],
      },
      {
        title: "Vehicles",
        href: "/rp-engine/vehicles",
        description: "A model people ride: cars, boats, helicopters and airplanes, with up to eight seats.",
        keywords: ["vehicle", "car", "boat", "plane", "aeroplane", "helicopter", "drive", "seat",
          "passenger", "driver", "flight", "takeoff", "scale", "particles", "fuel"],
      },
      {
        title: "Custom blocks",
        href: "/rp-engine/blocks",
        description: "A block you can place, mine and stand on: states, plants, crops, stairs, slabs and doors.",
        keywords: ["block", "blocks", "ore", "note block", "mushroom", "mine", "hardness",
          "blockstate", "custom block", "light", "rotate", "state", "plant", "tripwire", "crop", "grow",
          "stairs", "slab", "door", "trapdoor", "grate", "bulb", "copper", "strip", "storage"],
      },
      {
        title: "Items",
        href: "/rp-engine/items",
        description: "A vanilla item wearing a different model.",
        keywords: ["item", "material", "model", "texture", "bbmodel", "lore", "glow", "copy-model"],
        items: [
          {
            title: "Stats and components",
            href: "/rp-engine/stats",
            description: "Damage, durability, enchantments and food.",
            keywords: ["attribute", "damage", "enchantment", "durability", "food", "hat", "keep on death"],
          },
          {
            title: "Actions",
            href: "/rp-engine/actions",
            description: "Triggers and a closed list of verbs.",
            keywords: ["action", "trigger", "right click", "cooldown", "command", "effect", "particle", "wand"],
          },
        ],
      },
      {
        title: "Armor",
        href: "/rp-engine/armour",
        description: "Any item worn on a body, with its own art.",
        keywords: ["armor", "armour", "equipment", "helmet", "leggings", "humanoid", "trim"],
      },
      {
        title: "Cosmetics",
        href: "/rp-engine/cosmetics",
        description: "Hats, backpacks and wings worn over armor.",
        keywords: ["cosmetic", "hat", "backpack", "wings", "cape", "tail", "wardrobe", "slot"],
      },
      {
        title: "GUIs",
        href: "/rp-engine/screens",
        description: "A picture drawn behind a container window.",
        keywords: ["screen", "gui", "menu", "container", "chest", "backdrop", "inventory"],
      },
      {
        title: "HUD",
        href: "/rp-engine/hud",
        description: "Something drawn over the game rather than behind a window.",
        keywords: ["hud", "overlay", "action bar", "boss bar", "mana", "health"],
      },
      {
        title: "Scoreboards",
        href: "/rp-engine/scoreboards",
        description: "The sidebar, written in YAML, with a background of your own.",
        keywords: ["scoreboard", "sidebar", "board", "background", "panel", "lines", "placeholder", "rank",
          "logo", "nine-slice", "toggle"],
      },
      {
        title: "Boss Bars",
        href: "/rp-engine/bossbars",
        description: "Text at the top of the screen, with a bar that follows any number.",
        keywords: ["boss bar", "bossbar", "bar", "progress", "timer", "top", "placeholder", "health", "toggle"],
      },
      {
        title: "Dialogs",
        href: "/rp-engine/dialogs",
        description: "Menus the game draws itself: buttons, pages, a command of their own, per-player settings.",
        keywords: ["dialog", "dialogs", "menu", "1.21.6", "button", "page", "rp page", "rp var", "setting",
          "target", "placeholder", "click sound", "show_dialog"],
      },
      {
        title: "Icons",
        href: "/rp-engine/icons",
        description: "Pictures that behave like letters, anywhere text renders.",
        keywords: ["icon", "font", "glyph", "emoji", "codepoint", "ascent", "shortcode", "animated", "gif",
          "alias", "permission"],
      },
      {
        title: "Sounds",
        href: "/rp-engine/sounds",
        description: "Real sound events, with subtitles.",
        keywords: ["sound", "ogg", "vorbis", "subtitle", "category", "stream", "audio", "stereo", "mono"],
      },
      {
        title: "Music",
        href: "/rp-engine/music",
        description: "Playlists that play by world, region or area, or on command.",
        keywords: ["music", "playlist", "soundtrack", "background", "track", "shuffle", "loop", "region",
          "worldguard", "stereo"],
      },
      {
        title: "Emotes",
        href: "/rp-engine/emotes",
        description: "Animations played on the player — solo, with a cast, or worn.",
        keywords: ["emote", "rig", "skin", "duet", "cast", "invite", "movement set", "stance"],
      },
      {
        title: "3D objects",
        href: "/rp-engine/objects",
        description: "Shader objects in the world: states, moves, turns and scripted sequences.",
        keywords: ["object", "shader", "3d", "black hole", "portal", "state", "sequence", "spawn",
          "move", "turn", "size", "seed"],
      },
      {
        title: "Text Effects",
        href: "/rp-engine/text-effects",
        description: "Text that waves, burns or shines, in item names, lore, chat and titles.",
        keywords: ["text effect", "effect", "fx", "shader", "rainbow", "gradient", "wave", "glow", "fire",
          "preset", "glsl", "chat", "item name", "lore", "minimessage", "colour", "color"],
      },
      {
        title: "VFX",
        href: "/rp-engine/vfx",
        description: "Spell and ability effects drawn in the world: a slash, a storm, a black hole.",
        keywords: ["vfx", "effect", "spell", "ability", "particles", "cast", "slash", "lightning", "preset",
          "item display", "sprite"],
      },
      {
        title: "Transitions",
        href: "/rp-engine/transitions",
        description: "Cover a player's screen while the server teleports them, then uncover it.",
        keywords: ["transition", "stinger", "wipe", "iris", "fade", "teleport", "loading", "title", "cover",
          "cutscene", "screen"],
      },
      {
        title: "Rank Tags",
        href: "/rp-engine/rank-tags",
        description: "The badge in front of a player's name, drawn from YAML.",
        keywords: ["rank", "tag", "prefix", "suffix", "luckperms", "badge", "permission", "placeholder", "chat"],
      },
      {
        title: "Recipes",
        href: "/rp-engine/recipes",
        description: "Crafting, cooking and stonecutting your own items.",
        keywords: ["recipe", "craft", "shaped", "shapeless", "smelting", "blasting", "stonecutting"],
      },
      {
        title: "Entities",
        href: "/rp-engine/entities",
        description: "A real mob wearing one of your models, animated by what it is doing.",
        keywords: ["entity", "mob", "custom mob", "spawn", "health", "tags", "ai", "guard", "boss",
          "boss bar", "ranged", "spawning", "biome", "level", "template", "extends", "equipment",
          "faction", "despawn", "egg", "animations", "sounds"],
        items: [
          {
            title: "Skills",
            href: "/rp-engine/skills",
            description: "Timed attacks, phases, summons and auras, as MythicMobs skill lines.",
            keywords: ["skill", "mechanic", "targeter", "trigger", "condition", "metaskill", "phase",
              "stance", "aura", "projectile", "missile", "threat", "boss", "mythicmobs", "summon",
              "cooldown", "onTimer", "onDamaged"],
          },
          {
            title: "Drops and spawners",
            href: "/rp-engine/drops-and-spawners",
            description: "Loot, weighted drop tables, and mobs kept alive round a point.",
            keywords: ["drops", "loot", "drop table", "droptable", "xp", "experience", "spawner",
              "leash", "mythicmobs"],
          },
        ],
      },
      {
        title: "Liquids",
        href: "/rp-engine/liquids",
        description: "Real water or lava with your rules applied inside a box.",
        keywords: ["liquid", "water", "lava", "pool", "acid", "effect", "damage", "swim",
          "colour", "color", "tint", "bucket", "biome"],
      },
    ],
  },
  {
    title: "Running a server",
    items: [
      {
        title: "Commands",
        href: "/rp-engine/commands",
        description: "Every command, and what it takes.",
        keywords: ["command", "rp", "rpe", "tab complete", "give", "reload", "purge"],
      },
      {
        title: "Permissions",
        href: "/rp-engine/permissions",
        description: "One node per command, and the three that gate something else.",
        keywords: ["permission", "node", "rpengine.admin", "op", "luckperms", "vault", "default"],
      },
      {
        title: "Configuration",
        href: "/rp-engine/config",
        description: "config.yml — the pack format, the chat palette, chat icons.",
        keywords: ["config", "chat", "colour", "prefix", "palette", "pack format", "port", "sync"],
      },
    ],
  },
  {
    title: "Plugin support",
    items: [
      {
        title: "Velocity (RPE Proxy)",
        href: "/rp-engine/proxy",
        description: "Send the pack from your proxy, once per network join.",
        keywords: ["velocity", "proxy", "bungeecord", "network", "rpe proxy", "server switch", "self host"],
      },
      {
        title: "PlaceholderAPI",
        href: "/rp-engine/placeholderapi",
        description: "Every placeholder, for scoreboards, menus and chat formats.",
        keywords: ["placeholderapi", "papi", "placeholder", "scoreboard", "hologram", "menu"],
      },
      {
        title: "MythicMobs",
        href: "/rp-engine/mythicmobs",
        description: "Three mechanics driven from a skill tree, and porting a MythicMobs mob.",
        keywords: ["mythicmobs", "mechanic", "rpmodel", "rpanimate", "skill", "onspawn", "boss",
          "port", "migrate", "modelengine"],
      },
      {
        title: "Citizens",
        href: "/rp-engine/citizens",
        description: "An NPC that keeps its model across a respawn.",
        keywords: ["citizens", "npc", "trait", "rpmodel", "respawn", "despawn", "persist"],
      },
      {
        title: "WorldGuard",
        href: "/rp-engine/worldguard",
        description: "Two region flags, built on events the engine already fired.",
        keywords: ["worldguard", "region", "flag", "protection", "spawn", "deny", "bypass"],
      },
      {
        title: "Bedrock and Geyser",
        href: "/rp-engine/bedrock",
        description: "What Bedrock players get, and what they do not.",
        keywords: ["bedrock", "geyser", "floodgate", "mcpack", "cross-play"],
      },
    ],
  },
  {
    title: "Migrating",
    items: [
      {
        title: "Adding a resource pack",
        href: "/rp-engine/resource-packs",
        description: "Drop an existing resource pack .zip in, shaders and overlays included, and it ships with everything else.",
        keywords: ["resource pack", "resourcepack", "zip", "existing pack", "shader", "shaders", "overlay",
          "pack.mcmeta", "convert", "import", "texture pack"],
      },
      {
        title: "Moving from ItemsAdder",
        href: "/rp-engine/itemsadder",
        description: "Drop an ItemsAdder pack in and it loads. What comes across, and what does not.",
        keywords: ["itemsadder", "ia", "migrate", "migration", "import", "convert", "contents",
          "font_images", "behaviours", "compatibility"],
      },
      {
        title: "Moving from Model Engine",
        href: "/rp-engine/modelengine",
        description: "Drop a blueprints folder in. The bone names already mean the same thing.",
        keywords: ["modelengine", "model engine", "blueprint", "blueprints", "bbmodel", "meg",
          "migrate", "migration", "rig", "bones"],
      },
      {
        title: "Moving from BetterModel",
        href: "/rp-engine/bettermodel",
        description: "Drop its plugin folder in: models become items, player animations become emotes.",
        keywords: ["bettermodel", "better model", "bbmodel", "blueprint", "player animation", "emote",
          "migrate", "migration", "rig", "bones"],
      },
      {
        title: "Moving from Nexo or Oraxen",
        href: "/rp-engine/nexo-oraxen",
        description: "Drop Nexo or Oraxen YAML in: items, furniture, blocks, glyphs, sounds and recipes.",
        keywords: ["nexo", "oraxen", "migrate", "migration", "import", "items", "furniture", "glyphs",
          "sounds", "recipes", "custom model data", "storage", "jukebox", "door", "stairs", "gif"],
      },
      {
        title: "Moving from CraftEngine",
        href: "/rp-engine/craftengine",
        description: "Drop a CraftEngine pack in: items, furniture, blocks, images, emoji, sounds and recipes, templates resolved.",
        keywords: ["craftengine", "craft engine", "migrate", "migration", "import", "templates", "furniture",
          "images", "emoji", "recipes"],
      },
    ],
  },
  {
    title: "Official addons",
    items: [
      {
        title: "Skateboards",
        href: "/rp-engine/skateboards",
        description: "Push, tuck, ollie, grind and wall ride, with a skatepark to build.",
        keywords: ["addon", "skateboard", "skatepark", "vehicle", "trick", "grind", "wall ride", "ollie", "example"],
      },
      {
        title: "BMX",
        href: "/rp-engine/bmx",
        description: "Pedal, manual and bunnyhop, with six air tricks that combine, and dirt jumps to ride at.",
        keywords: ["addon", "bmx", "bike", "bicycle", "trails", "dirt jump", "vehicle", "trick", "manual",
          "wheelie", "barspin", "tailwhip", "truck driver", "bunnyhop"],
      },
      {
        title: "Rollerskates",
        href: "/rp-engine/rollerskates",
        description: "Skates players wear: strides, crossovers, skating backwards, jumps and flips that combine.",
        keywords: ["addon", "rollerskates", "skates", "skating", "roller", "vehicle", "trick", "flip", "/skates"],
      },
      {
        title: "Surfing",
        href: "/rp-engine/surfing",
        description: "A surfboard, and wave pools with real moving water you build with one command.",
        keywords: ["addon", "surfing", "surfboard", "surf", "wave", "wave pool", "/wavepool", "water", "vehicle", "trick"],
      },
      {
        title: "Portals",
        href: "/rp-engine/portals",
        description: "Rings of sparks you see through to the other side and walk through, placed by command.",
        keywords: ["addon", "portal", "portals", "teleport", "window", "see through", "gateway", "travel",
          "/portals", "26.2"],
      },
      {
        title: "Paintball",
        href: "/rp-engine/paintball",
        description: "Paintball as team deathmatch, free for all or capture the flag, with bots and a field it builds for you.",
        keywords: ["addon", "paintball", "minigame", "game", "5v5", "team", "red", "blue", "arena", "marker",
          "gun", "grenade", "aim", "scoreboard", "hud", "/pb", "1.21.11", "ffa", "ctf", "capture the flag", "bots"],
      },
      {
        title: "Go Karts",
        href: "/rp-engine/gokarts",
        description: "Go-kart racing: drifting, boost pads, jumps, item boxes and bots, on circuits it builds for you.",
        keywords: ["addon", "gokarts", "go kart", "kart", "karts", "racing", "race", "track", "circuit", "drift",
          "minigame", "bots", "/kart", "vehicle"],
      },
      {
        title: "Cutscenes",
        href: "/rp-engine/cutscenes",
        description: "Cutscenes made in a 3D editor in your browser: people, creatures, cameras, transitions and dialogue on a timeline.",
        keywords: ["addon", "cutscene", "cutscenes", "cinematic", "camera", "timeline", "keyframe", "npc", "story",
          "editor", "/cutscene", "mine-imator", "dialogue", "subtitle"],
      },
    ],
  },
  {
    title: "Developers",
    items: [
      {
        title: "Plugin API",
        href: "/rp-engine/api",
        description: "Drive items, models, emotes, vehicles and icons from your own plugin.",
        keywords: ["api", "java", "kotlin", "developer", "bukkit", "softdepend", "event", "listener", "registry",
          "vehicle", "fuel"],
      },
    ],
  },
];

/**
 * Flat, in reading order — what the pager, the search index and the sitemap
 * walk. A child follows its parent, which is the order the sidebar shows and
 * therefore the order "next" should mean.
 */
export const engineItems: NavItem[] = engineNav.flatMap((group) =>
  group.items.flatMap((item) => [
    { title: item.title, href: item.href, description: item.description, keywords: item.keywords },
    ...(item.items ?? []),
  ]),
);

/** Whether a path belongs to this section. */
export function inEngine(pathname: string): boolean {
  return pathname === ENGINE_ROOT || pathname.startsWith(`${ENGINE_ROOT}/`);
}

/**
 * The eyebrow above a page's title.
 *
 * A child page shows its PARENT rather than its group: on "Armour" the useful
 * thing to say is "Items", and the group name is already the heading it sits
 * under in the sidebar beside it.
 */
export function engineGroupOf(href: string): string | undefined {
  for (const group of engineNav) {
    for (const item of group.items) {
      if (item.href === href) return group.title;
      if (item.items?.some((child) => child.href === href)) return item.title;
    }
  }
  return undefined;
}

/** The pages either side of {@link href}, for the pager. */
export function engineNeighbours(href: string) {
  const at = engineItems.findIndex((item) => item.href === href);
  if (at < 0) return { previous: undefined, next: undefined };
  return {
    previous: at > 0 ? engineItems[at - 1] : undefined,
    next: at < engineItems.length - 1 ? engineItems[at + 1] : undefined,
  };
}
