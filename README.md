<div align="center">

# pi-recap-next

**Press `Alt+R` in [pi](https://pi.dev) to see where the conversation stopped and what to do next.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

English · [中文](README.zh-CN.md)

</div>

<!-- TODO: GIF of coming back to a long session and pressing Alt+R -->

Come back to a long session and you have to scroll to remember where you were. `Alt+R` writes a two-line recap of the active branch above the editor: where it stopped, and the next action. Press it again to hide it or cancel a pending request.

It never runs in the background and never generates on its own. While the agent is working, or before there is anything to recap, the key just tells you why nothing happened.

## Install

```bash
pi install git:github.com/zzhan111/pi-recap-next
```

Then `/reload`.

## Choose the model

Each recap sends at most 2,048 tokens of excerpts and asks for at most 256 tokens back, so a small, fast model is enough. Recap picks the model in this order:

1. `model` in `~/.pi/agent/recap.json`, if you set one:

   ```json
   { "model": "<provider>/<model-id>" }
   ```

   Write it the way you would pass it to `pi --model`, then `/reload`. If that model isn't available, `Alt+R` says so and sends nothing.
2. Otherwise DeepSeek's `deepseek-flash` (`deepseek/deepseek-flash`), if you have it.
3. Otherwise the model your session is using.

Recap only reads `recap.json`; it never creates or writes it.

## Change the shortcut

Add one entry to `~/.pi/agent/keybindings.json`, then `/reload`:

```json
{ "extensions.recap.toggle": ["alt+r", "ctrl+shift+r"] }
```

Use one key, a list, or `[]` to turn recap off. Pi keeps its own conflict checks and `/hotkeys` listing.

## Development

```bash
npm test
```

Offline harness details: [docs/recap.md](docs/recap.md).

## License

MIT
