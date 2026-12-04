# cliffs-envSetup

Dotfiles and a setup script for macOS and Linux (zsh, vim, tmux, git).

## New machine

```sh
git clone https://github.com/cliffchung/cliffs-envSetup.git ~/workspace/cliffs-envSetup
cd ~/workspace/cliffs-envSetup
./setup_environment.sh
```

The script is safe to re-run. It installs missing tools (Homebrew on macOS, apt
on Linux), backs up any dotfile it replaces to `~/dot_backup.<date>/`, copies
every `dot_*` file and folder to `~/.<name>`, and installs vim plugins.

## Updating a machine

```sh
git pull && ./setup_environment.sh
```

## Machine-specific config (never overwritten, not in the repo)

The repo stays generic; each machine keeps its own customizations in these files.

| File | Use it for |
|---|---|
| `~/.zshrc_machine` | PATH entries, aliases, SDKs, tool-installer snippets for this machine only |
| `~/.gitconfig_local` | `user.email`, credential helper |
| `~/.environment` | extra environment for bash |

- `~/.zshrc_machine` is sourced at the end of `~/.zshrc` (just before syntax
  highlighting), so its PATH entries and functions override the generic setup.
  The script seeds it from `dot_zshrc_machine` the first time, then never touches it.
- Tool installers (gcloud, rustup, etc.) often append to `~/.zshrc`; move those
  lines into `~/.zshrc_machine`, or the next `./setup_environment.sh` replaces them.

## Vim

- Plugins are managed by vim-plug and install themselves on first launch if missing.
- CoC (completion, go-to-definition, rename) loads only where node and Vim 9.0.0438+
  exist, so the vimrc still works on minimal machines. Language servers install
  automatically: TypeScript, Python, JSON, YAML, Markdown; Rust if `cargo` exists;
  Swift if `sourcekit-lsp` exists (Xcode or a Swift toolchain).
- MacVim opened from the Dock doesn't read `~/.zshrc`; the vimrc adds Homebrew to
  `PATH` and finds node (nvm default, then Homebrew) itself.
- Leader is `,`. No leader mapping is a prefix of another, so all fire instantly.
  Code actions are under `,c` (`,ca` `,cc` `,cs` `,cf` `,cl`), refactors under `,r`
  (`,rn` rename, `,re`, `,rs`).

## Firefox (M1/M2 Macs only)

`firefox/user.js` turns off AV1 (no hardware decoder on M1/M2) and keeps video
calls on VP8/H.264. The script installs it into each Firefox profile only on
M1/M2 Macs. Restart Firefox afterwards.
