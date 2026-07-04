import type { Modularium } from 'modularium';

export interface SamplePluginSettings {
	greeting: string;
	launches: number;
}

export const DEFAULT_SETTINGS: SamplePluginSettings = {
	greeting: 'Hello from the sample plugin',
	launches: 0,
};

/** Render the plugin's Settings tab. Modularium settings tabs are a `render(host)` callback (not a class),
 * so we build the DOM here and persist changes through `modularium.data`. */
export function renderSettingsTab(
	host: HTMLElement,
	ctx: { settings: SamplePluginSettings; save: (s: SamplePluginSettings) => Promise<void>; modularium: Modularium },
): void {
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
