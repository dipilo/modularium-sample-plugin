import type { Modularium } from 'modularium';
import { DEFAULT_SETTINGS, renderSettingsTab, type SamplePluginSettings } from './settings';

// Remember to rename ids/names for your own plugin!

let settings: SamplePluginSettings = { ...DEFAULT_SETTINGS };

export async function activate(modularium: Modularium): Promise<void> {
	modularium.log('activated on Modularium', modularium.version);

	// Load persisted settings from plugins/<id>/data.json, then count this launch.
	const saved = (await modularium.data.load()) as Partial<SamplePluginSettings> | null;
	settings = { ...DEFAULT_SETTINGS, ...(saved ?? {}) };
	settings.launches = (settings.launches ?? 0) + 1;
	await modularium.data.save(settings);
	const save = (s: SamplePluginSettings) => modularium.data.save(s);

	// A headless action, invokable by id from the host or other plugins.
	modularium.registerAction({
		actionId: 'ping',
		title: 'Ping',
		description: 'Returns pong',
		handler: async () => ({ ok: true, result: 'pong' }),
	});

	// A command in the palette (Ctrl/Cmd+Shift+P), with a hotkey. Mod = Cmd on macOS, Ctrl elsewhere.
	modularium.addCommand({
		id: 'say-greeting',
		name: 'Sample: Say greeting',
		hotkey: 'Mod+Shift+Y',
		run: () => modularium.ui.toast(settings.greeting),
	});

	// A live status-bar item, updated every second. The handle lets you change it over time; it's removed
	// automatically when the plugin is disabled.
	const clock = modularium.ui.addStatusBarItem({ id: 'clock', text: '', title: 'Current time' });
	const tick = () => clock.setText(new Date().toLocaleTimeString());
	tick();
	modularium.registerInterval(tick, 1000);

	// A top-bar button that toggles the shared bottom-right overlay.
	modularium.ui.addToolbarButton({
		id: 'hello',
		icon: '/critter/jerboa.avif',
		title: 'Say hello',
		onClick: () =>
			modularium.ui.overlay.isOpen()
				? modularium.ui.overlay.hide()
				: modularium.ui.overlay.showImage('/critter/jerboa.avif'),
	});

	// A per-pack action button (appears in each pack's action area).
	modularium.ui.addPackAction({
		id: 'count-mods',
		label: 'Count mods',
		description: 'Show how many mods this pack has',
		handler: async ({ packName }) => {
			const pack = (await modularium.packs.read(packName)) as { mods?: unknown[] } | null;
			const count = pack && Array.isArray(pack.mods) ? pack.mods.length : 0;
			modularium.ui.toast(`${packName}: ${count} mods`);
		},
	});

	// A Settings tab (under the Community plugins header).
	modularium.ui.addSettingsTab({
		id: 'main',
		title: 'Sample Plugin',
		render: (host) => renderSettingsTab(host, { settings, save, modularium }),
	});

	// React to host lifecycle events: 'app:ready' | 'pack:open' | 'pack:launch' | 'search:results'.
	modularium.on('pack:launch', ({ packName }) => modularium.log('launched', packName));

	// A global DOM listener that is auto-removed on unload.
	modularium.registerDomEvent(document, 'visibilitychange', () =>
		modularium.log('visibility', document.visibilityState),
	);

	// Extend another feature instead of adding your own UI: add a critter to the Critter dropdown.
	modularium.contribute('critter', { id: 'sample-critter', label: 'Sample Critter', image: '/critter/puffin.avif' });

	// Anything the API can't auto-dispose should be released here (this one is illustrative — the interval
	// above is already auto-cleared by registerInterval).
	modularium.onunload(() => modularium.log('cleaning up'));
}

// Optional top-level teardown. Exporting `onunload` (or `deactivate`) is equivalent to registering it via
// `modularium.onunload(...)`.
export function onunload(): void {
	// eslint-disable-next-line no-console
	console.log('[sample-plugin] goodbye');
}
