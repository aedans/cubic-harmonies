# Item notes from a mod's code

Haiku reads a mod's decompiled code and writes a tooltip for each item in `items/<mod>.txt`, by the rules in
[DESIGN.md](../../docs/DESIGN.md) (Tooltips). `written/<mod>.json` keeps each line with the code that proves it, and
`notes.ts` puts them in the pack without it.

    node tools/item-facts/haiku.ts oritech <code>/oritech <results> --dry
    AT_ONCE=27 RISE=30 node tools/item-facts/haiku.ts oritech <code>/oritech <results>
    node tools/item-facts/notes.ts <results>

`<code>` has a folder of decompiled code for each mod (Vineflower), and `vanilla/` with Minecraft's. A mod whose items live
in a library, like Sophisticated Core, needs both in its folder. It runs on the Claude plan Claude Code is signed in to,
at about half a percent of a 5-hour session per batch, and stops after `RISE` percent. `--dry` uses nothing: check there
that every batch gets the classes that matter, since missing code causes most mistakes.

## Checking

Every line's quote is checked against the code, but not whether the line reads it right. Mistakes so far were mostly:

- which click, and what an ability does until it's bound or turned on
- numbers the pack's config changes, or that add up in an odd way
- what a call into Minecraft leads to, like chunk loading
- items the pack removes

Edit `written/<mod>.json`, then run `notes.ts` with no folder. A note written by hand in another file wins.

## Not done

- Minecraft's own items. `vanilla.ts` has rules for them, not used yet, and `items/minecraft.txt` the list
- Vanilla Backport, and the copper furnaces
- Many notes have more than the five lines DESIGN.md asks for

`main.ts`, `run.ts`, `facts.ts` and `draft.ts` are the older version for a local model, which split reading and writing.
