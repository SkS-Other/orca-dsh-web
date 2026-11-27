# DSH Web

[Русская версия](README.ru.md)

An Orca plugin: keeps one DeepSeek Harness host per project and profile and opens
the Web UI in an Orca tab.

- The footer has a single **DSH** button: it opens a panel with all profiles from
  `$DSH_HOME/profiles` (default `~/.dsh/profiles`). A new profile appears in the
  panel after "Refresh", without reloading the plugin.
- For each profile the panel shows the status, the URL and an "Open" button; a
  running profile also gets a stop icon next to it. Opening brings the host up if
  it is not running yet, and creates a project tab.
- Commands in the palette: "profiles", "open (web)", "open (unity)",
  "stop project", "stop all".
- Hosts do not get in each other's way: each project has its own tmux session
  `orca-dsh-web-<hash>` and its own port (`--port 0`), so several projects can run
  their hosts at the same time, even on different profiles.
- The status bar shows the number of live hosts of the current project; green
  means at least one profile is running.
- Launching again reuses a live host.
- **No consoles pile up.** The plugin never opens an Orca terminal: DSH runs in a
  detached tmux session that the plugin tracks by name. Every 30 s the plugin stops
  hosts whose Orca project is gone, and on start it removes `orca-dsh-web-*`
  sessions that its storage does not know (leftovers of a crash or an old version).
  "Stop all" kills every session of the plugin.
- **Auto-stop**: when all tabs with the host's address are closed, the host is
  shut down after the `stopAfterSeconds` (60 s by default, `0` — never). The
  countdown starts only after the plugin has seen the tab at least once, so a DSH
  opened in a regular browser is unaffected.
- Logs: `~/.cache/orca-dsh-web/dsh-web-<hash>.log`; manually — `tmux attach -t orca-dsh-web-<hash>`.
- The interface follows Orca's UI language: English by default, Russian when Orca runs in Russian.
  Command and setting labels in the manifest are English.

Settings: `command` (`dsh web --no-open --port 0`), `unityCommand`
(`dsh unity --no-open --port 0`), `stopAfterSeconds`.

Requirements: the `dsh` CLI and `tmux` on the machine where Orca runs.

Limitations:

- Works on the local host only: tmux is unavailable for a remote workspace.
- macOS and Linux. Windows has no tmux, so the plugin cannot start a host there.
- DSH lives in tmux, not in the Orca terminal, so the standard hooks and the DSH
  status in Orca do not work.
- Each host is a separate DSH process: keep only the projects you need open.

Orca does not let plugins add a row to the agents list: the plugin does not
replace the built-in DeepSeek Harness row (it launches `dsh-tui`) but adds its own
panel and status bar.

## Validation

```sh
orca plugin validate .
orca plugin test .
orca plugin check .
```
