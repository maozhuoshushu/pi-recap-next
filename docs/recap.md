# Use recap

Press Alt+R to generate a recap of the active conversation branch. Press it again to hide the recap or cancel a pending request. Recap starts hidden and never generates in the background. While the agent is working, or before the branch has any text to recap, the key shows a short notice saying why nothing happened.

The widget appears above the editor. Its inline `↳ recap` marker precedes the stop and next action. Both generated fields wrap to the available width without ellipsis clipping. At widths below two columns, the widget renders no rows until the window widens. Pi owns the surrounding spacing and viewport.

## Change the shortcut

Add this one entry to your existing `<agent-dir>/keybindings.json`:

```json
{
	"extensions.recap.toggle": ["alt+r", "ctrl+shift+r"]
}
```

Use a key string for one shortcut, a list for several shortcuts, or `[]` to disable recap. The entry replaces the default `alt+r`. Remove the entry to restore the default. Use Pi's case-sensitive key syntax, including `pageUp`.

Run `/reload` once after editing the file. The agent directory defaults to `~/.pi/agent`; `PI_CODING_AGENT_DIR` overrides it. Recap never creates or writes configuration files. There is no separate recap settings file or command.

Missing, unreadable, or malformed files use the default. An invalid entry also uses the default, including a list with any invalid member. Identical duplicate keys register once.

Pi retains shortcut dispatch, conflict diagnostics, and `/hotkeys` discovery. Reserved editor-global conflicts skip the extension shortcut. Other built-in conflicts and extension conflicts produce native warnings and use the native winner. Equivalent modifier orderings can escape Pi's string-based conflict checks.

Recap reads only its entry during each extension factory invocation. This small read-only parser is needed because Pi 1.3.0 has no public fresh file loader. The global keybinding manager is not ready during startup factories and still holds old values during reload factories and `session_start`. Recap does not import private SDK loaders or mutate that manager.

## Verify offline

Run the deterministic harness with Node 24.5 or newer. It uses the installed Pi SDK and an in-memory faux provider. It makes no paid provider calls and writes no session or keybinding files.

```sh
RECAP_TEST_NODE_MODULES=/absolute/path/to/native-host/node_modules \
node test/verify.mjs
```

Omit `RECAP_TEST_NODE_MODULES` when the packages resolve from the checkout. To check production TypeScript too, set `RECAP_TEST_TYPESCRIPT` to an installed `typescript/lib/typescript.js`. Neither variable configures the extension.

The harness checks full wrapped rows at widths 40, 67, and 133, theme changes, resizing, sanitation, cancellation drainage, lifecycle invalidation, branch projection, and provider bounds. It compares the key grammar with the installed host loader. The reload test uses the real `AgentSession.reload`, interactive reload handler, shortcut dispatcher, and UI reset with an in-memory resource loader and stubbed drawing methods. It checks list replacement, disabling, re-enabling, and default restoration after one reload each. A component check does not prove the complete host layout.

## Check the terminal layout

Set `PI_BIN` to the installed Pi executable and `TEST_SESSION` to a nonempty session fixture. Set `RECAP_EXTENSION` to this directory's absolute `index.ts` path. Run this command in a real terminal, not through redirected stdin or stdout.

```sh
sandbox=$(mktemp -d)
(
	trap 'rm -rf -- "$sandbox"' EXIT
	cp -- "$TEST_SESSION" "$sandbox/session.jsonl"
	printf 'Inspect %s/tui.log from another terminal before quitting Pi.\n' "$sandbox"
	cd "$sandbox"
	PI_CODING_AGENT_DIR="$sandbox/agent" PI_OFFLINE=1 PI_TELEMETRY=0 \
	PI_TUI_WRITE_LOG="$sandbox/tui.log" \
	"$PI_BIN" --no-extensions --no-mcp --no-tools --no-skills \
		--no-prompt-templates --no-context-files --no-themes \
		--extension "$RECAP_EXTENSION" --session "$sandbox/session.jsonl" \
		--model deepseek/deepseek-flash --tui-mode regular
)
```

The command stores session and agent data inside the sandbox. Inspect the log from another terminal while Pi runs. Cleanup removes only this newly created sandbox.

Startup makes no recap request. Alt+R requests `deepseek/deepseek-flash` through the host registry's existing authentication. Do not trigger generation with live credentials unless a paid call is authorized. Without that model or authentication, recap fails without choosing another model. Use an in-memory faux provider for offline visual checks.

Resize to widths 40, 67, and 133. Change the theme, cancel, resume main work, navigate the tree, switch sessions, and reload. Repeat with `--tui-mode fullscreen`. Check above-editor order, complete suffixes, natural wrapping, and host spacing. A finite-height viewport can hide rows without deleting their text.

Check that rapid shortcut repeats never start parallel requests and that canceled results never return. Provider abort is cooperative. A provider that ignores cancellation can hold the request slot and delay shutdown. Remote billing cancellation is not guaranteed.

Generated output remains limited to 256 tokens or the model's smaller positive maximum. Recap rejects incomplete completions and JSON text over 4096 UTF-16 code units. It sanitizes terminal controls without silently clipping valid fields. Input excerpts remain bounded, and requests have no tools, retries, or retained cache and a 20-second deadline.
