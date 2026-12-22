{
  description = "Reproducible development environment for garmin-nhost";

  # The lock file freezes the nixpkgs revision and nhost-cli version.
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs = { self, nixpkgs }:
    let
      supportedSystems = [ "x86_64-linux" "aarch64-linux" ];
      forAllSystems = nixpkgs.lib.genAttrs supportedSystems;
    in {
      devShells = forAllSystems (system:
        let pkgs = import nixpkgs { inherit system; };
        in {
          default = pkgs.mkShell {
            packages = with pkgs; [
              nhost-cli
              nodejs_22
              docker-client
              python312
              python312Packages.pip
              python312Packages.venvShellHook
              ruff
            ];

            venvDir = ".venv";
            postShellHook = ''
              unset SOURCE_DATE_EPOCH
              # Also upgrade existing virtualenvs; editable installs pick up Python edits.
              if [[ ! -x .venv/bin/coach || sync/pyproject.toml -nt .venv/bin/coach || sync/requirements.txt -nt .venv/bin/coach ]]; then
                python -m pip install -e ./sync
              fi
              echo "garmin-nhost shell: nhost $(nhost --version | tail -n1), node $(node --version), python $(python --version)"
            '';
          };
        });
    };
}
