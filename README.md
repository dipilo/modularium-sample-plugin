# Modularium Sample Plugin

This is a sample plugin for [Modularium](https://github.com/dipilo/modularium-releases).

It uses TypeScript for type-checking and documentation, and depends on the plugin type definitions
([modularium](https://github.com/dipilo/modularium-api), i.e. `modularium.d.ts`).

This sample demonstrates much of what the plugin API can do:

- Registers a headless action (`registerAction`).
- Adds a command **Sample: Say greeting** with a hotkey, shown in the command palette (Ctrl/Cmd+Shift+P).
- Adds a live status-bar clock (`ui.addStatusBarItem`) updated with `registerInterval`.
- Adds a top-bar button that toggles the shared overlay (`ui.addToolbarButton`).
- Adds a per-pack action that counts a pack's mods (`ui.addPackAction`).
- Adds a Settings tab whose value is persisted with `data.load`/`data.save`.
- Reacts to a lifecycle event (`on('pack:launch', …)`) and a global DOM event (`registerDomEvent`).
- Contributes a critter to the Critter dropdown (`contribute('critter', …)`).
- Cleans up with `onunload`.

## First time developing plugins?

Quick-start for new plugin devs:

- Check whether a plugin for what you want already exists in the in-app browser (Settings → Community
  plugins → Browse).
- Make a copy of this repo as a template with the **Use this template** button.
- Clone your repo to a local folder.
- Install [Node.js](https://nodejs.org) (v18+), then run `npm install` in your repo folder.
- Run `npm run dev` to compile `src/main.ts` → `plugin.js` in watch mode.
- Copy the folder into your Modularium plugins folder (Settings → Community plugins → **Open Folder**), or
  develop directly inside `%APPDATA%/Modularium/plugins/<your-plugin-id>/`.
- In Modularium, turn on community plugins (Settings → Community plugins), then **Rescan** and enable yours.

## Building

- `npm install` — install dependencies.
- `npm run dev` — compile in watch mode.
- `npm run build` — type-check and produce a minified `plugin.js`.

## How install works (important difference from Obsidian)

Modularium installs a plugin from the **default branch** of its GitHub repo — it fetches
`modularium-plugin.json` and the entry file (`plugin.js`) directly. So, unlike Obsidian (which ships build
output only in GitHub releases), **you commit the built `plugin.js`** to this repo. The release workflow is
optional and provided for changelogs / future release-based installs.

## Releasing new versions

- Update `modularium-plugin.json` with the new `version` and the `minAppVersion` your plugin needs.
- Update `versions.json` with `"new-plugin-version": "minimum-modularium-version"` so older Modularium
  versions can find a compatible release.
- Commit the rebuilt `plugin.js`.
- Optionally create a GitHub release tagged with the exact version (no `v` prefix) and attach `plugin.js`
  and `modularium-plugin.json`.

> You can bump versions with `npm version patch|minor|major` after setting `minAppVersion` in
> `modularium-plugin.json`; the `version` script updates the manifest and `versions.json`.

## Adding your plugin to the community list

- Make sure your repo has a `README.md`, a committed `plugin.js`, and a valid `modularium-plugin.json`.
- Open a pull request against [dipilo/modularium-releases](https://github.com/dipilo/modularium-releases)
  adding your plugin to `community-plugins.json`.

## Manifest fields

See [modularium-api](https://github.com/dipilo/modularium-api) for the full manifest and API reference.

## Funding

Add a `fundingUrl` to `modularium-plugin.json` to show a **Donate** button on your plugin's card. It can be
a single URL or a map of several:

```json
{ "fundingUrl": "https://buymeacoffee.com/you" }
```

```json
{
  "fundingUrl": {
    "Buy Me a Coffee": "https://buymeacoffee.com/you",
    "GitHub Sponsor": "https://github.com/sponsors/you"
  }
}
```

## API documentation

See [dipilo/modularium-api](https://github.com/dipilo/modularium-api).
