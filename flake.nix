{
  description = "Cubic Harmonies modpack dev shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      forAllSystems = f: nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f nixpkgs.legacyPackages.${system});

      # Serves the pack and launches the Prism instance whose pre-launch command syncs from it
      run = pkgs: pkgs.writeShellApplication {
        name = "cube-run";
        runtimeInputs = [ pkgs.packwiz pkgs.curl ];
        text = ''
          instance="''${CUBE_INSTANCE:-ultracube}"

          if [ ! -f pack.toml ]; then
            echo "run this from the pack directory" >&2
            exit 1
          fi
          if ! command -v prismlauncher >/dev/null; then
            echo "prismlauncher is not on PATH" >&2
            exit 1
          fi

          # Point the instance at this flake's Java 21; a bogus signature makes Prism re-probe it instead of
          # falling back to the global cached probe
          prism_cfg="''${XDG_DATA_HOME:-$HOME/.local/share}/PrismLauncher/prismlauncher.cfg"
          instance_dir="$(sed -n 's/^InstanceDir=//p' "$prism_cfg" 2>/dev/null || true)"
          instance_cfg="''${instance_dir:-''${prism_cfg%/*}/instances}/$instance/instance.cfg"
          if [ -f "$instance_cfg" ]; then
            sed -i \
              -e '/^JavaPath=/d' -e '/^JavaSignature=/d' -e '/^JavaVersion=/d' \
              -e '/^OverrideJavaLocation=/d' -e '/^AutomaticJava=/d' \
              -e 's|^\[General\]$|[General]\nJavaPath=${pkgs.jdk21}/bin/java\nOverrideJavaLocation=true\nAutomaticJava=false\nJavaSignature=recheck|' \
              "$instance_cfg"
          else
            echo "warning: no Prism instance at $instance_cfg" >&2
          fi

          packwiz serve &
          server=$!
          trap 'kill "$server" 2>/dev/null' EXIT

          until curl -sf http://localhost:8080/pack.toml >/dev/null; do
            if ! kill -0 "$server" 2>/dev/null; then
              echo "packwiz serve exited" >&2
              exit 1
            fi
            sleep 0.2
          done

          prismlauncher -l "$instance"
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

      apps = forAllSystems (pkgs: {
        default = {
          type = "app";
          program = "${run pkgs}/bin/cube-run";
        };
      });
    };
}
