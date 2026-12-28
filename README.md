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
| `~/.tmux-host.conf` | this machine's tmux label and colour (`set -g @host_label "laptop"`, `set -g @host_color "blue"`), extra key bindings |
| `~/.gitconfig_local` | `user.email`, credential helper |
| `~/.environment` | extra environment for bash |

- `~/.zshrc_machine` is sourced at the end of `~/.zshrc` (just before syntax
  highlighting), so its PATH entries and functions override the generic setup.
  The script seeds it from `dot_zshrc_machine` the first time, then never touches it.
- Tool installers (gcloud, rustup, etc.) often append to `~/.zshrc`; move those
  lines into `~/.zshrc_machine`, or the next `./setup_environment.sh` replaces them.

## Ghostty and tmux

Every Ghostty tab runs tmux, so the Cmd keys drive tmux. They send ordinary tmux keys,
so they work the same in a tab that is ssh'd into another machine with this config.

| Key | tmux key | Does |
|---|---|---|
| Cmd+P | `C-a f` | find any pane by name and jump to it; Claude Code panes show their state |
| Cmd+J | `C-a j` | scratch shell in a popup, in the current folder |
| Cmd+T | `C-a c` | new window |
| Cmd+1..9 | Alt+1..9 | go to a window |
| Cmd+Opt+Left/Right | Ctrl+PageUp/PageDown | previous / next window |
| Cmd+D, Cmd+Shift+D | `C-a \`, `C-a -` | split right / down |
| Cmd+Shift+Enter | `C-a z` | zoom the pane |
| Cmd+W | `C-a x` | close the pane (asks first) |
| Cmd+F | `C-a /` | search the scrollback |
| Cmd+Opt+T, Cmd+Shift+[ ] | | new Ghostty tab, switch Ghostty tabs |
| Ctrl+` | | quick terminal: a plain shell from anywhere |

- The status bar uses only the terminal's own palette, so it follows the terminal's theme
  and light/dark mode, also over ssh. Give each machine its own `@host_color`.
- A new tmux client cannot attach to a server started by an older tmux. After upgrading
  tmux, restart its server before detaching.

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
