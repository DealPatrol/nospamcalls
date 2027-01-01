import assert from 'node:assert/strict';
import { test } from 'node:test';
import { replayDay, fetchFtcComplaints } from '../src/lib/server/gov';

test('FTC requires both bounds, resumes by offset and surfaces page failures', async (t) => {
	const day = '2026-12-21';
	const calls: URL[] = [];
	t.mock.method(globalThis, 'fetch', async (url: string) => {
		const p = new URL(url);
		calls.push(p);
		return Response.json({ data: Array.from({length: calls.length === 1 ? 50 : 0}, () => ({})) });
	});
	const result = await replayDay(day, 'ftc', false, 2);
	assert.equal(result.lastPage, 3);
	assert.equal(result.added, 0);
	assert.deepEqual(calls.map((u) => u.searchParams.get('offset')), ['100', '150']);
	assert.equal(calls[0].searchParams.get('created_date_from'), '"2026-12-21 00:00:00"');
	assert.equal(calls[0].searchParams.get('created_date_to'), '"2026-12-21 23:59:59"');
	t.mock.restoreAll();
	t.mock.method(globalThis, 'fetch', async (url: string) => new URL(url).searchParams.get('offset') === '0'
		? Response.json({data: Array(50).fill({})}) : new Response(null, {status: 429}));
	await assert.rejects(fetchFtcComplaints(day, 2), /429/);
});

test('FCC bounds are half open and date validation precedes network access', async (t) => {
	let count = 0;
	t.mock.method(globalThis, 'fetch', async (url: string) => {
		count++;
		const query = new URL(url).searchParams;
		assert.match(query.get('$where')!, />= '2026-12-21T00:00:00' AND ticket_created < '2026-12-22T00:00:00'/);
		return Response.json([]);
	});
	for (const date of ['2026-02-30','2099-01-01','invalid']) await assert.rejects(replayDay(date, 'fcc'));
	assert.equal(count, 0);
	assert.equal((await replayDay('2026-12-21', 'fcc')).valid, 0);
	assert.equal(count, 1);
});
