# Cubic Harmonies

A short but difficult automation modpack with only a single source of FE: The Cube.

- Unique power distribution and item logistics with batteries and logistic pipes rather than long cables or digital storage.
- A variety of processing lines for efficiently generating resources rather than horizontally scaling production.
- Free-form progression through lots of optional content designed to be played start to end without spending a hundred hours.
- ProjectE accessible early where (almost) every item has an EMC value, balanced by high FE requirements for transmuting items.

## Playing with Nix

`nix run github:aedans/cubic-harmonies --refresh` installs and starts the pack, and running it again updates it. You need [Prism Launcher](https://prismlauncher.org) installed and signed in; the pack shows up there as its own instance, Cubic Harmonies. From a checkout, `nix run` plays your working copy instead.

`nix run github:aedans/cubic-harmonies#server --refresh` does the same for a server, kept in `~/.local/share/cubic-harmonies/server` (or `$CUBE_HOME/server`). The first run stops to ask you to accept Minecraft's EULA.
