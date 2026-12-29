{
  description = "Cubic Harmonies modpack: dev shell and commands to play and host it";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs, ... }:
    let
      forAllSystems = f: nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f nixpkgs.legacyPackages.${system});

      versions = (builtins.fromTOML (builtins.readFile ./pack.toml)).versions;

      # Shell setup for both commands: where they keep their files, and which pack they use. Run in a checkout that's
      # the working tree, anywhere else the revision of the flake.
      locate = ''
        root="''${CUBE_HOME:-''${XDG_DATA_HOME:-$HOME/.local/share}/cubic-harmonies}"

        if [ -f pack.toml ]; then
          packwiz refresh
          pack="$PWD"
        else
          pack="${self}"
        fi
      '';

      # The command that installs or updates a pack in the current directory, given the path of its pack.toml
      install = pkgs:
        let
          installer = pkgs.fetchurl {
            url = "https://github.com/packwiz/packwiz-installer/releases/download/v0.5.14/packwiz-installer.jar";
            hash = "sha256-yfZGkI00DYR3OUipp9mLwdriUNNeEBbcbiuEWXYLVZg=";
          };
          bootstrap = pkgs.fetchurl {
            url = "https://github.com/packwiz/packwiz-installer-bootstrap/releases/download/v0.0.3/packwiz-installer-bootstrap.jar";
            hash = "sha256-qPuyTcYEJ46X9GiOgtPZGjGLmO/AjV2/y8vKtkQ9EWw=";
          };
        in
        "${pkgs.jdk21}/bin/java -jar ${bootstrap} --bootstrap-no-update --bootstrap-main-jar ${installer}";

      # Plays the pack in the player's own Prism, from an instance this creates and keeps up to date
      run = pkgs:
        let
          # Prism's pre-launch command, run in the game directory
          sync = pkgs.writeShellScript "cube-sync" ''
            exec ${install pkgs} "$1/pack.toml"
          '';

          components = (pkgs.formats.json { }).generate "mmc-pack.json" {
            formatVersion = 1;
            components = [
              { uid = "net.minecraft"; version = versions.minecraft; important = true; }
              { uid = "net.neoforged"; version = versions.neoforge; }
            ];
          };
        in
        pkgs.writeShellApplication {
          name = "cube-run";
          runtimeInputs = [ pkgs.packwiz ];
          text = ''
            ${locate}

            if ! command -v prismlauncher >/dev/null; then
              echo "Install Prism Launcher first: https://prismlauncher.org" >&2
              exit 1
            fi

            prism="''${XDG_DATA_HOME:-$HOME/.local/share}/PrismLauncher"
            instances="$(sed -n 's/^InstanceDir=//p' "$prism/prismlauncher.cfg" 2>/dev/null || true)"
            case "$instances" in
              /*) ;;
              *) instances="$prism/''${instances:-instances}" ;;
            esac
            instance="$instances/cubic-harmonies"
            mkdir -p "$root" "$instance"

            # The instance's settings are only written once, so the player can change them in Prism. They name these
            # links, which follow the flake.
            ln -sfn "$pack" "$root/pack"
            ln -sfn ${sync} "$root/sync"
            ln -sfn ${pkgs.jdk21} "$root/jdk"
            install -m 644 ${components} "$instance/mmc-pack.json"

            # The bogus Java signature makes Prism probe this Java, not reuse what it knows about its default one
            if [ ! -f "$instance/instance.cfg" ]; then
              cat >"$instance/instance.cfg" <<CFG
            [General]
            ConfigVersion=1.3
            InstanceType=OneSix
            name=Cubic Harmonies
            OverrideCommands=true
            PreLaunchCommand=$root/sync $root/pack
            OverrideJavaLocation=true
            AutomaticJava=false
            JavaPath=$root/jdk/bin/java
            JavaSignature=recheck
            OverrideMemory=true
            MinMemAlloc=512
            MaxMemAlloc=8192
            CFG
            fi

            exec prismlauncher -l cubic-harmonies "$@"
          '';
        };

      # Runs a dedicated server for the pack, with its console in the terminal
      serve = pkgs: pkgs.writeShellApplication {
        name = "cube-server";
        runtimeInputs = [ pkgs.packwiz pkgs.curl pkgs.jdk21 ];
        text = ''
          ${locate}
          server="$root/server"
          mkdir -p "$server"
          cd "$server"

          # Only written once, so the host can change it
          if [ ! -f user_jvm_args.txt ]; then
            echo "-Xmx6G" >user_jvm_args.txt
          fi

          # Recorded after the install succeeds, so one cut short starts over
          if [ "$(cat .neoforge-version 2>/dev/null)" != "${versions.neoforge}" ]; then
            curl -fL -o neoforge-installer.jar \
              "https://maven.neoforged.net/releases/net/neoforged/neoforge/${versions.neoforge}/neoforge-${versions.neoforge}-installer.jar"
            java -jar neoforge-installer.jar --installServer .
            rm -f neoforge-installer.jar
            echo "${versions.neoforge}" >.neoforge-version
          fi

          ${install pkgs} -g -s server "$pack/pack.toml"

          if ! grep -qs '^eula=true' eula.txt; then
            echo "To host a server, read https://aka.ms/MinecraftEULA, then put eula=true in $server/eula.txt" >&2
            exit 1
          fi

          exec java @user_jvm_args.txt "@libraries/net/neoforged/neoforge/${versions.neoforge}/unix_args.txt" nogui "$@"
        '';
      };
    in {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.packwiz # modpack manager
            pkgs.nodejs # runs tools/, so textures come out byte for byte the same on every machine
          ];
        };
      });

      packages = forAllSystems (pkgs: { default = run pkgs; server = serve pkgs; });
    };
}
