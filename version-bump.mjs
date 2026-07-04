import { readFileSync, writeFileSync } from 'fs';

const targetVersion = process.env.npm_package_version;

// Read minAppVersion from the manifest and set the manifest version to the target version.
const manifest = JSON.parse(readFileSync('modularium-plugin.json', 'utf8'));
const minAppVersion = manifest.minAppVersion || '';
manifest.version = targetVersion;
writeFileSync('modularium-plugin.json', JSON.stringify(manifest, null, '\t') + '\n');

// Record "plugin version -> minimum Modularium version" so older apps can find a compatible release.
const versions = JSON.parse(readFileSync('versions.json', 'utf8'));
if (!(targetVersion in versions)) {
	versions[targetVersion] = minAppVersion;
	writeFileSync('versions.json', JSON.stringify(versions, null, '\t') + '\n');
}
