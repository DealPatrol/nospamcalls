import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const get = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');

test('public entrypoints do not promise cash recovery or a privacy label', () => {
	for (const path of [
		'routes/+page.svelte', 'routes/get-paid/+page.svelte', 'routes/iphone-app/+page.svelte',
		'routes/privacy/+page.svelte', 'routes/compare/+page.svelte', 'routes/best-spam-call-blockers/+page.svelte',
		'lib/content/iphone-app.ts', 'lib/content/pro.ts'
	]) {
		assert.doesNotMatch(get(path), /claim cash|automated TCPA cash recovery|data not collected|often, yes|\$500–\$1,500-type/i, path);
	}
});

test('the toolkit separates complaints, settlements, and private claims', () => {
	const body = get('routes/get-paid/+page.svelte');
	assert.match(body, /does not start a private claim or a payout/);
	assert.match(body, /settlement has its own eligibility and claim deadline/);
	assert.match(body, /Illustrative amounts, not a payout estimate/);
	assert.match(body, /consumercomplaints\.fcc\.gov/);
	assert.match(body, /uscode\.house\.gov/);
});

test('iPhone disclosures explain requested network metadata and link the host notice', () => {
	const privacy = get('routes/privacy/+page.svelte');
	const app = get('routes/iphone-app/+page.svelte');
	assert.match(privacy, /IP address and user-agent/);
	assert.match(privacy, /vercel\.com\/legal\/privacy-notice/);
	assert.match(app, /IP address and user-agent/);
});
