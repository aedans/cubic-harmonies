// Minecraft's own items. The model knows the game, so it writes from that and uses the code to check numbers and versions.

type Swap = { from: string; to: string }

export const KNOWN = 'knowledge'

// Everything else is plumbing that every class names: positions, registries, packets, rendering.
const PLAY = /^net\/minecraft\/world\/(item|level\/block|entity|inventory|effect|food|level\/(storage|gameevent)|damagesource)\//
const TOO_GENERAL = /\/(Items|Blocks|Item|ItemStack|Block|BlockBehaviour|Entity|LivingEntity|EntityType|BlockEntityType|CreativeModeTabs|BlockStateProperties|Property|IntegerProperty|EnumProperty|BooleanProperty|DirectionProperty|BlockState|BlockEntity|MobEffects|SoundType|MapColor|package-info)\.java$/

const SWAPS: Swap[] = [
  { from: 'The reader has never used the mod, is holding the item', to: 'These are items from Minecraft 1.21.1 itself. The reader knows how to mine, craft and place blocks, but not the mechanics people look up on the wiki. They are holding the item' },
  { from: 'Everything you need is above, so there is nothing to search. Work out from the code what each item does', to: 'You know Minecraft well, so start from what you know of version 1.21.1, then check it against the code above. There is nothing to search. Work out what each item does' },
  { from: "Every line has the code that shows it's true: the file, and a quote copied exactly, without \"...\" or changes.", to: `Every line has the code that shows it's true: the file, and a quote copied exactly, without "..." or changes. When the code above doesn't show something you're certain of, use {"file":"${KNOWN}","quote":"<what you know, in one sentence>"} instead. Never use that for something the code above contradicts, for anything you half remember, or for something that changed between versions.` },
  { from: '- Use only the code above, never what you remember about the mod. Versions differ.', to: '- Where the code above and your memory disagree, the code is right. Leave out anything from after 1.21.1.\n- The pack may change drops, recipes and uses. Its code under pack/ beats both.' },
]

export const isPlay = (path: string): boolean => /\/lang\/en_us\.json$|loot_table\//.test(path) || PLAY.test(path) && !TOO_GENERAL.test(path)

export const vanillaRules = (rules: string): string => SWAPS.reduce((text, { from, to }) => {
  if (!text.includes(from)) throw new Error(`The rules no longer say: ${from}`)
  return text.replace(from, () => to)
}, rules)
