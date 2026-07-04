/*
 * THIS FILE IS THE BUILT PLUGIN ENTRY (regenerate with `npm run build`).
 * Source lives in src/main.ts and src/settings.ts.
 *
 * Unlike Obsidian (which installs from GitHub releases), Modularium installs a plugin from the default
 * branch of its repo, so the built plugin.js is committed here.
 */
'use strict';

const DEFAULT_SETTINGS = { greeting: 'Hello from the sample plugin', launches: 0 };

function renderSettingsTab(host, ctx) {
	host.innerHTML = '';

	const title = document.createElement('div');
	title.style.cssText = 'font-weight:700;';
	title.textContent = 'Sample Plugin';

	const desc = document.createElement('div');
	desc.style.cssText = 'color:var(--muted); font-size:12px; margin-top:2px;';
	desc.textContent = `The greeting shown by the "Say greeting" command. Launched ${ctx.settings.launches} time(s).`;

	const label = document.createElement('label');
	label.style.cssText = 'display:flex; flex-direction:column; gap:6px; margin-top:10px; max-width:360px;';
	const span = document.createElement('span');
	span.style.cssText = 'font-size:12px; color:var(--muted);';
	span.textContent = 'Greeting';
	const input = document.createElement('input');
	input.type = 'text';
	input.value = ctx.settings.greeting;
	input.onchange = async () => {
		ctx.settings.greeting = input.value;
		await ctx.save(ctx.settings);
		ctx.modularium.ui.toast('Saved');
	};
	label.append(span, input);

	host.append(title, desc, label);
}

let settings = { ...DEFAULT_SETTINGS };

async function activate(modularium) {
	modularium.log('activated on Modularium', modularium.version);

	const saved = await modularium.data.load();
	settings = { ...DEFAULT_SETTINGS, ...(saved || {}) };
	settings.launches = (settings.launches || 0) + 1;
	await modularium.data.save(settings);
	const save = (s) => modularium.data.save(s);

	modularium.registerAction({
		actionId: 'ping',
		title: 'Ping',
		description: 'Returns pong',
		handler: async () => ({ ok: true, result: 'pong' }),
	});

	modularium.addCommand({
		id: 'say-greeting',
		name: 'Sample: Say greeting',
		hotkey: 'Mod+Shift+Y',
		run: () => modularium.ui.toast(settings.greeting),
	});

	const clock = modularium.ui.addStatusBarItem({ id: 'clock', text: '', title: 'Current time' });
	const tick = () => clock.setText(new Date().toLocaleTimeString());
	tick();
	modularium.registerInterval(tick, 1000);

	modularium.ui.addToolbarButton({
		id: 'hello',
		icon: '/critter/jerboa.avif',
		title: 'Say hello',
		onClick: () =>
			modularium.ui.overlay.isOpen()
				? modularium.ui.overlay.hide()
				: modularium.ui.overlay.showImage('/critter/jerboa.avif'),
	});

	modularium.ui.addPackAction({
		id: 'count-mods',
		label: 'Count mods',
		description: 'Show how many mods this pack has',
		handler: async ({ packName }) => {
			const pack = await modularium.packs.read(packName);
			const count = pack && Array.isArray(pack.mods) ? pack.mods.length : 0;
			modularium.ui.toast(`${packName}: ${count} mods`);
		},
	});

	modularium.ui.addSettingsTab({
		id: 'main',
		title: 'Sample Plugin',
		render: (host) => renderSettingsTab(host, { settings, save, modularium }),
	});

	modularium.on('pack:launch', ({ packName }) => modularium.log('launched', packName));

	modularium.registerDomEvent(document, 'visibilitychange', () =>
		modularium.log('visibility', document.visibilityState),
	);

	modularium.contribute('critter', { id: 'sample-critter', label: 'Sample Critter', image: '/critter/puffin.avif' });

	modularium.onunload(() => modularium.log('cleaning up'));
}

function onunload() {
	console.log('[sample-plugin] goodbye');
}

module.exports = { activate, onunload };
