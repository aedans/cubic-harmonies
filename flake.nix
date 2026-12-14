{
  description = "Ultracube modpack dev shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      forAllSystems = f: nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" ] (system: f nixpkgs.legacyPackages.${system});

      # Serves the pack and launches the Prism instance whose pre-launch command syncs from it
      run = pkgs: pkgs.writeShellApplication {
        name = "ultracube-run";
        runtimeInputs = [ pkgs.packwiz pkgs.curl ];
        text = ''
          instance="''${ULTRACUBE_INSTANCE:-ultracube}"

          if [ ! -f pack.toml ]; then
            echo "run this from the pack directory" >&2
            exit 1
          fi
          if ! command -v prismlauncher >/dev/null; then
            echo "prismlauncher is not on PATH" >&2
            exit 1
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
          ];
        };
      });

      apps = forAllSystems (pkgs: {
        default = {
          type = "app";
          program = "${run pkgs}/bin/ultracube-run";
        };
      });
    };
}
