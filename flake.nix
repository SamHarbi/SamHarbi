{
  description = "A Nix-flake-based Node.js development environment";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-unstable";
  };

  outputs = { self , nixpkgs ,... }: let
    system = "x86_64-linux";
  in {
    devShells."${system}".default = let
      NPM_CONFIG_PREFIX = "npm-global";
      pkgs = import nixpkgs {
        inherit system;
      };
    in pkgs.mkShell {
      packages = with pkgs; [
        nodejs_25
        chromium
        imagemagick
      ];

      shellHook = ''
        mkdir -p ${NPM_CONFIG_PREFIX}
        npm set prefix ${NPM_CONFIG_PREFIX}
        export PATH="${NPM_CONFIG_PREFIX}/bin:$PATH"
        export BROWSER="$(which chromium)"
      '';
    };
  };
}